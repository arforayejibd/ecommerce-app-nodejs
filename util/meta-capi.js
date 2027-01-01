const https = require("https");
const crypto = require("crypto");

function sha256(value) {
  if (!value) return undefined;
  return crypto.createHash("sha256").update(String(value).trim().toLowerCase()).digest("hex");
}

function normalizePhone(phone) {
  if (!phone) return undefined;
  let digits = String(phone).replace(/[^\d]/g, "");
  if (!digits) return undefined;
  if (digits.startsWith("01") && digits.length === 11) {
    digits = "88" + digits;
  }
  return sha256(digits);
}

function parseCookies(cookieHeader) {
  const map = {};
  if (!cookieHeader) return map;
  cookieHeader.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      map[k] = decodeURIComponent(v);
    }
  });
  return map;
}

function extractPixelId(pixelConfig) {
  if (!pixelConfig || !pixelConfig.code) return null;
  const raw = String(pixelConfig.code).trim();
  if (/^\d{6,25}$/.test(raw)) return raw;
  const match = raw.match(/fbq\(\s*['"]init['"]\s*,\s*['"](\d+)['"]/i) || raw.match(/id=(\d{6,25})/);
  return match ? match[1] : null;
}

function generateEventId(prefix = "evt") {
  const rand = crypto.randomBytes(6).toString("hex");
  return `${prefix}_${Date.now()}_${rand}`;
}

function getClientIp(req) {
  if (!req) return undefined;
  const fwd = req.headers && req.headers["x-forwarded-for"];
  if (fwd) return String(fwd).split(",")[0].trim();
  return req.ip || (req.connection && req.connection.remoteAddress) || undefined;
}

function sendCapiEvent({ req, pixelConfig, eventName, eventId, customData, userData, eventSourceUrl }) {
  try {
    const cfg = pixelConfig || (req && req.app && req.app.locals && req.app.locals.pixelConfig) || null;
    if (!cfg || !(cfg.status === true || cfg.status == 1)) return;

    const pixelId = extractPixelId(cfg);
    const token = cfg.token ? String(cfg.token).trim() : "";
    if (!pixelId || !token || token === "EAAC...") return;

    const cookies = parseCookies(req && req.headers ? req.headers.cookie : "");
    const ip = getClientIp(req);
    const ua = req && req.headers ? req.headers["user-agent"] : undefined;

    const builtUserData = {
      ...(ip ? { client_ip_address: ip } : {}),
      ...(ua ? { client_user_agent: ua } : {}),
      ...(cookies._fbp ? { fbp: cookies._fbp } : {}),
      ...(cookies._fbc ? { fbc: cookies._fbc } : {}),
    };

    if (userData) {
      if (userData.phone) builtUserData.ph = [normalizePhone(userData.phone)];
      if (userData.email) builtUserData.em = [sha256(userData.email)];
      if (userData.name) {
        const parts = String(userData.name).trim().split(/\s+/);
        if (parts[0]) builtUserData.fn = [sha256(parts[0])];
        if (parts.length > 1) builtUserData.ln = [sha256(parts.slice(1).join(" "))];
      }
      if (userData.city) builtUserData.ct = [sha256(userData.city)];
      builtUserData.country = [sha256("bd")];
    }

    const sourceUrl =
      eventSourceUrl ||
      (req ? `${req.protocol || "https"}://${req.get ? req.get("host") : ""}${req.originalUrl || "/"}` : undefined);

    const payloadObj = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId || generateEventId(eventName.toLowerCase()),
          action_source: "website",
          ...(sourceUrl ? { event_source_url: sourceUrl } : {}),
          user_data: builtUserData,
          ...(customData && Object.keys(customData).length > 0 ? { custom_data: customData } : {}),
        },
      ],
    };

    const testCode = (cfg.test_event_code || process.env.META_TEST_EVENT_CODE || "").trim();
    if (testCode) {
      payloadObj.test_event_code = testCode;
    }

    const body = JSON.stringify(payloadObj);
    const options = {
      hostname: "graph.facebook.com",
      path: `/v20.0/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(body),
      },
      timeout: 5000,
    };

    const request = https.request(options, (res) => {
      let respData = "";
      res.on("data", (chunk) => {
        respData += chunk;
      });
      res.on("end", () => {
        if (res.statusCode >= 400) {
          console.log(`[Meta CAPI] ${eventName} (${res.statusCode}):`, respData);
        }
      });
    });

    request.on("error", (err) => {
      console.log(`[Meta CAPI] ${eventName} error:`, err.message);
    });
    request.on("timeout", () => {
      request.destroy();
    });
    request.write(body);
    request.end();
  } catch (err) {
    console.log("[Meta CAPI] unexpected error:", err.message);
  }
}

module.exports = {
  extractPixelId,
  generateEventId,
  sendCapiEvent,
};
