const Client = require('ssh2-sftp-client');
const path = require('path');
const os = require('os');
const fs = require('fs');

// Helper to load SSH private key safely
function getPrivateKey(keyPath) {
  const defaultPath = path.join(os.homedir(), '.ssh', 'id_rsa');
  const targetPath = keyPath || defaultPath;
  if (fs.existsSync(targetPath)) {
    return fs.readFileSync(targetPath);
  }
  return null;
}

// Target Sites Configuration
// Add or edit your site connection details below
const SITES = {
  adiba: {
    name: 'Adiba Collection',
    host: process.env.ADIBA_HOST || '103.112.62.87',
    port: parseInt(process.env.ADIBA_PORT || '22', 10),
    username: process.env.ADIBA_USER || 'xmgvjnsi',
    privateKeyPath: process.env.ADIBA_KEY_PATH || null,
    remotePath: process.env.ADIBA_REMOTE_PATH || '/home/xmgvjnsi/onecommerce'
  },
  sdoctor: {
    name: 'Doctor Secret',
    host: process.env.SITE2_HOST || '103.112.62.87',
    port: parseInt(process.env.SITE2_PORT || '22', 10),
    username: process.env.SITE2_USER || 'sodaitop',
    privateKeyPath: process.env.SITE2_KEY_PATH || null,
    remotePath: process.env.SITE2_REMOTE_PATH || '/home/sodaitop/doctorsecret'
  },
  baang: {
    name: 'BangTheFrog',
    host: process.env.BAANG_HOST || '103.112.62.87',
    port: parseInt(process.env.BAANG_PORT || '22', 10),
    username: process.env.BAANG_USER || 'baangbdc',
    privateKeyPath: process.env.BAANG_KEY_PATH || null,
    remotePath: process.env.BAANG_REMOTE_PATH || '/home/baangbdc/baangbd'
  }
};

// Aliases for site keys
const ALIASES = {
  site1: 'adiba',
  main: 'adiba',
  bangthefrog: 'baang'
};

const IGNORED = [
  'node_modules',
  '.git',
  '.env',
  'scratch',
  'access.log',
  'cookies.txt',
  'deploy.js',
  'package-lock.json',
  'pixel-config.json',
  'gtm-config.json',
  'banners.json',
  'banner-categories.json',
  'courier-config.json',
  'footer-config.json',
  'media.json',
  'payment-config.json',
  'sms-config.json',
  'uploads',
  'database.sqlite',
  'db.sqlite'
];

async function syncDir(sftp, localDir, remoteDir) {
  await sftp.mkdir(remoteDir, true);
  const entries = fs.readdirSync(localDir, { withFileTypes: true });

  for (const entry of entries) {
    if (IGNORED.includes(entry.name)) continue;

    const localPath = path.join(localDir, entry.name);
    const remotePath = path.posix.join(remoteDir, entry.name);

    if (entry.isDirectory()) {
      await syncDir(sftp, localPath, remotePath);
    } else if (entry.isFile()) {
      console.log(`  📤 Uploading: ${path.relative(__dirname, localPath)}`);
      await sftp.fastPut(localPath, remotePath);
    }
  }
}

async function deployToSite(siteKey, siteConfig) {
  const sftp = new Client();
  const privateKey = getPrivateKey(siteConfig.privateKeyPath);

  if (!privateKey && !siteConfig.password) {
    console.error(`❌ SSH private key not found for [${siteKey}] (${siteConfig.name})`);
    return false;
  }

  const sftpConfig = {
    host: siteConfig.host,
    port: siteConfig.port,
    username: siteConfig.username,
    ...(privateKey ? { privateKey } : {}),
    ...(siteConfig.password ? { password: siteConfig.password } : {})
  };

  console.log(`\n🚀 Deploying to [${siteKey}] (${siteConfig.name})...`);
  console.log(`📡 Connecting to ${siteConfig.host}:${siteConfig.port} as ${siteConfig.username}...`);

  try {
    await sftp.connect(sftpConfig);
    console.log('✅ Connected successfully!');
    console.log(`📂 Syncing project files to ${siteConfig.remotePath}...`);

    await syncDir(sftp, __dirname, siteConfig.remotePath);

    console.log('🎉 Files uploaded successfully!');

    // Touch tmp/restart.txt to restart cPanel Passenger Node.js app
    const tmpDir = path.posix.join(siteConfig.remotePath, 'tmp');
    const restartFile = path.posix.join(tmpDir, 'restart.txt');
    try {
      await sftp.mkdir(tmpDir, true);
      await sftp.put(Buffer.from(new Date().toString()), restartFile);
      console.log('🔄 Triggered Node.js app restart (tmp/restart.txt)');
    } catch (err) {
      console.log('Note: Could not touch tmp/restart.txt:', err.message);
    }

    return true;
  } catch (err) {
    console.error(`❌ Deployment failed for [${siteKey}]:`, err.message);
    return false;
  } finally {
    await sftp.end();
    console.log(`🔌 Connection closed for [${siteKey}].`);
  }
}

async function main() {
  const args = process.argv.slice(2);
  let rawTarget = args[0] ? args[0].toLowerCase() : 'adiba';
  const target = ALIASES[rawTarget] || rawTarget;

  if (!args[0]) {
    console.log(`ℹ️ No target site specified. Defaulting to 'adiba' (Adiba Collection).`);
    console.log(`💡 Usage: node deploy.js <siteKey|all>`);
    console.log(`   Available sites: ${Object.keys(SITES).join(', ')}, all\n`);
  }

  if (target === 'all') {
    console.log(`🌐 Deploying to ALL ${Object.keys(SITES).length} sites...`);
    for (const [key, config] of Object.entries(SITES)) {
      await deployToSite(key, config);
    }
  } else if (SITES[target]) {
    await deployToSite(target, SITES[target]);
  } else {
    console.error(`❌ Unknown target site '${args[0]}'.`);
    console.log(`Available sites:`);
    for (const [key, cfg] of Object.entries(SITES)) {
      console.log(`  - ${key}: ${cfg.name} (${cfg.remotePath})`);
    }
    console.log(`  - all: Deploy to all sites`);
    process.exit(1);
  }
}

main();
