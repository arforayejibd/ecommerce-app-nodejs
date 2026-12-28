const DEFAULT_PAGES = [
  {
    slug: "contact-us",
    title: "যোগাযোগ (Contact Us)",
    content:
      "<h3>আমাদের সাথে যোগাযোগ করুন</h3>\n<p>যেকোনো প্রশ্ন, অর্ডার সংক্রান্ত সহায়তা বা মতামতের জন্য আমাদের কাস্টমার কেয়ার টিমের সাথে যোগাযোগ করুন।</p>\n<ul>\n<li><strong>কাস্টমার সাপোর্ট সময়:</strong> প্রতিদিন সকাল ১০টা – রাত ১০টা</li>\n<li><strong>ঠিকানা:</strong> ঢাকা, বাংলাদেশ</li>\n</ul>",
    status: true,
  },
  {
    slug: "order-procedure",
    title: "Order Procedure (অর্ডার করার নিয়ম)",
    content:
      "<h3>সহজ ৩টি ধাপে অর্ডার করুন</h3>\n<ol>\n<li>আপনার পছন্দের পণ্যটি সিলেক্ট করে <strong>অর্ডার করুন</strong> বা <strong>কার্টে যোগ করুন</strong> বাটনে ক্লিক করুন।</li>\n<li>আপনার নাম, মোবাইল নম্বর এবং ডেলিভারি ঠিকানা লিখুন।</li>\n<li><strong>অর্ডার কনফার্ম করুন</strong> বাটনে ক্লিক করুন — আমাদের প্রতিনিধি দ্রুত আপনার সাথে যোগাযোগ করবে।</li>\n</ol>",
    status: true,
  },
  {
    slug: "delivery-rules",
    title: "Delivery Rules (ডেলিভারি নিয়মাবলী)",
    content:
      "<h3>ডেলিভারি সময় ও চার্জ</h3>\n<ul>\n<li><strong>ঢাকার ভিতরে:</strong> ১-২ কার্যদিবসের মধ্যে ডেলিভারি (চার্জ ৬০ টাকা)।</li>\n<li><strong>ঢাকার বাইরে:</strong> ২-৪ কার্যদিবসের মধ্যে কুরিয়ারের মাধ্যমে ডেলিভারি (চার্জ ১২০ টাকা)।</li>\n<li>ক্যাশ অন ডেলিভারিতে ডেলিভারি ম্যানের সামনে পণ্য চেক করে নেওয়ার সুযোগ রয়েছে।</li>\n</ul>",
    status: true,
  },
  {
    slug: "return-policy",
    title: "Return Policy (রিটার্ন পলিসি)",
    content:
      "<h3>পণ্য রিটার্ন ও পরিবর্তন নীতিমালা</h3>\n<ul>\n<li>পণ্য হাতে পাওয়ার সময় ডেলিভারি ম্যানের উপস্থিতিতে চেক করে নিন।</li>\n<li>কোনো ত্রুটিপূর্ণ বা ভুল পণ্য পেলে ৩ দিনের মধ্যে আমাদের সাপোর্ট নম্বরে যোগাযোগ করলে বিনামূল্যে পরিবর্তন করে দেওয়া হবে।</li>\n<li>ব্যবহৃত বা ক্ষতিগ্রস্ত পণ্য রিটার্নযোগ্য নয়।</li>\n</ul>",
    status: true,
  },
  {
    slug: "terms-of-service",
    title: "Terms of Service (শর্তাবলী)",
    content:
      "<h3>সেবার শর্তাবলী</h3>\n<p>আমাদের ওয়েবসাইট ব্যবহার এবং অর্ডার করার মাধ্যমে আপনি আমাদের শর্তাবলীর সাথে সম্মত হচ্ছেন। পণ্যের মূল্য, স্টক এবং অফার যেকোনো সময় পূর্ব ঘোষণা ছাড়াই পরিবর্তিত হতে পারে।</p>",
    status: true,
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy (গোপনীয়তা নীতি)",
    content:
      "<h3>গ্রাহকের তথ্যের গোপনীয়তা</h3>\n<p>অর্ডার প্রক্রিয়াকরণ ও ডেলিভারির জন্য সংগৃহীত আপনার নাম, মোবাইল নম্বর এবং ঠিকানা সম্পূর্ণ নিরাপদ রাখা হয় এবং তৃতীয় কোনো পক্ষের সাথে শেয়ার করা হয় না।</p>",
    status: true,
  },
  {
    slug: "shipping-policy",
    title: "Shipping Policy (শিপিং পলিসি)",
    content:
      "<h3>শিপিং ও কুরিয়ার তথ্য</h3>\n<p>অর্ডার কনফার্ম হওয়ার ২৪ ঘণ্টার মধ্যে পণ্য প্যাকিং ও কুরিয়ারের কাছে হস্তান্তর করা হয়। ট্র্যাকিং পেজ থেকে আপনার অর্ডারের বর্তমান অবস্থা দেখতে পারবেন।</p>",
    status: true,
  },
];

async function ensureDefaultPages(PageModel) {
  await PageModel.sync();
  for (const page of DEFAULT_PAGES) {
    const existing = await PageModel.findOne({ where: { slug: page.slug } });
    if (!existing) {
      await PageModel.create(page);
    }
  }
}

module.exports = { DEFAULT_PAGES, ensureDefaultPages };
