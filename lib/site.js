// =====================================================================
//  QUDRA HAIR OIL: sari website ki settings isi aik file mein hain.
//  Number, price, text, FAQ, policies sab yahan change karein.
// =====================================================================

export const site = {
  name: "Qudra Hair Oil",
  short: "Qudra",
  tagline: "Herbal hair oil",
  urduTagline: "قدرت کا تحفہ، آپ کے بالوں کے لیے",
  // Live domain (SEO, sitemap, link preview ke liye). GitHub Pages par build khud set karta hai.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.qudrahairoil.pk",

  // Client (Saleem bhai) ka WhatsApp: country code ke sath, bina + aur spaces
  whatsapp: "923156055656",
  phoneDisplay: "0315-6055656",

  // Floating button aur header se jo message pehle se likha aaye
  waGreeting: "Assalam o Alaikum! I want to order Qudra Hair Oil.",

  email: "", // optional, e.g. "info@qudrahairoil.pk" (khali = nahi dikhe ga)
  city: "", // optional, e.g. "Multan, Punjab, Pakistan"
  // Social links: khali = icon nahi dikhe ga
  socials: { Facebook: "", Instagram: "", TikTok: "", YouTube: "" },

  // Delivery (client se confirm karein)
  deliveryCharge: 200,
  freeDeliveryFrom: 4000, // itne ya zyada ke order par delivery free
  deliveryDays: [3, 5], // kitne working din mein pohanchta hai (kam se kam, zyada se zyada)
};

// Aik hi product
export const product = {
  id: "qudra-200",
  name: "Qudra Herbal Hair Oil",
  size: "200 ml",
  price: 2000,
  was: null, // purani (cut) price, e.g. 2499. null = koi discount nahi dikhaye ga
  highlights: ["Nourishes hair roots", "Supports stronger hair", "Helps reduce breakage", "Adds natural shine"],
  howItWorks:
    "Warm oil carries the herbs into the scalp while you massage. The massage brings blood flow to the roots, and the oils coat each strand so it breaks less when you comb.",
};

// Hero ke 4 gol icons
export const heroPoints = [
  ["root", "Reduces", "hair fall"],
  ["sprout", "Stimulates", "growth"],
  ["spark", "Strong &", "shiny hair"],
  ["shield", "Safe for", "all hair types"],
];

// Hero ke neeche ki patti
export const trust = [
  ["leaf", "Herbal formula", "Amla, rosemary, kalonji"],
  ["cash", "Cash on delivery", "Pay when it arrives"],
  ["truck", "Delivery all over Pakistan", `In ${site.deliveryDays[0]}–${site.deliveryDays[1]} working days`],
  ["whatsapp", "Order on WhatsApp", "Quick and easy"],
  ["clock", "Visible results", "With 6–8 weeks of use"],
];

export const nav = [
  ["#top", "Home"],
  ["#product", "Hair Oil"],
  ["#benefits", "Benefits"],
  ["#ingredients", "Ingredients"],
  ["#how-to-use", "How to use"],
  ["#faq", "FAQ"],
  ["#contact", "Contact"],
];

// Fayde (client se confirm karein, sirf sach likhein)
export const benefits = [
  { icon: "root", title: "Helps reduce hair fall", text: "Regular scalp massage with herbs like amla and methi strengthens hair from the root." },
  { icon: "drop", title: "Deep nourishment", text: "A blend of coconut and almond oils soaks into dry, rough hair and softens it." },
  { icon: "leaf", title: "Helps with dandruff", text: "Kalonji and rosemary keep the scalp clean and calm, so flakes and itching ease off." },
  { icon: "spark", title: "Natural shine", text: "Hair looks smoother and shinier after a few weeks of steady use." },
  { icon: "shield", title: "Less breakage", text: "Oiled lengths tangle less and split less when you comb and style." },
  { icon: "wave", title: "Washes out easily", text: "A light mix that rinses out with one gentle shampoo." },
];

// Ingredients (client se asal list confirm karein)
export const ingredients = [
  { icon: "amla", name: "Amla", ur: "آملہ", text: "Rich in vitamin C, a classic for strong roots." },
  { icon: "rosemary", name: "Rosemary", ur: "روزمیری", text: "Refreshes the scalp and supports healthy growth." },
  { icon: "kalonji", name: "Kalonji", ur: "کلونجی", text: "Black seed, used for generations against hair fall." },
  { icon: "methi", name: "Methi", ur: "میتھی", text: "Fenugreek seeds for thicker, fuller-looking hair." },
  { icon: "coconut", name: "Coconut oil", ur: "ناریل کا تیل", text: "Light base oil that softens and protects." },
  { icon: "almond", name: "Almond oil", ur: "بادام کا تیل", text: "Vitamin E for smooth, shiny lengths." },
];

export const steps = [
  { title: "Warm it", text: "Stand the bottle in warm water for a minute. Never microwave it." },
  { title: "Apply to the scalp", text: "Part your hair and apply with fingertips, section by section." },
  { title: "Massage", text: "Massage gently in small circles for 5 to 10 minutes." },
  { title: "Leave and wash", text: "Leave for 2 hours or overnight, then wash with a mild shampoo." },
];

// Customer reviews: SIRF asli reviews daalein (customer ki ijazat ke sath).
// Misal: { name: "Ayesha, Lahore", text: "Hair fall bohat kam ho gaya.", photo: "/reviews/ayesha.jpg" }
// Photo public/reviews/ folder mein rakhein. Khali list = "apna review bhejein" wala card dikhta hai.
export const reviews = [];

export const faqs = [
  { q: "How do I place an order?", a: "Tap any “Order on WhatsApp” button, or fill in the order form. Your order opens in WhatsApp; send it and we confirm it there." },
  { q: "Is cash on delivery available?", a: "Yes. Cash on delivery is available all over Pakistan. You pay when the parcel reaches you." },
  { q: "How long does delivery take?", a: `Usually ${site.deliveryDays[0]} to ${site.deliveryDays[1]} working days, depending on your city.` },
  { q: "What are the delivery charges?", a: `Rs ${site.deliveryCharge}. Delivery is free on orders of Rs ${site.freeDeliveryFrom.toLocaleString("en-US")} or more.` },
  { q: "How often should I use it?", a: "Two to three times a week works best. Use it steadily for at least 6 to 8 weeks before judging results." },
  { q: "Who can use it?", a: "Men and women with any hair type. If you have sensitive skin, try a little on your inner arm a day before first use." },
];

// Policies (client se confirm karein). Har item aik paragraph hai.
export const policies = {
  "shipping-policy": {
    title: "Shipping policy",
    body: [
      "We deliver all over Pakistan through courier. Orders are confirmed on WhatsApp before dispatch.",
      `Delivery usually takes ${site.deliveryDays[0]} to ${site.deliveryDays[1]} working days after confirmation, depending on your city.`,
      `Delivery charge is Rs ${site.deliveryCharge} per order. Orders of Rs ${site.freeDeliveryFrom.toLocaleString("en-US")} or more are delivered free.`,
      "Payment is cash on delivery. Please keep the exact amount ready when the rider arrives.",
    ],
  },
  "return-policy": {
    title: "Refund & return policy",
    body: [
      "If your parcel arrives damaged, leaking or with the wrong item, message us on WhatsApp within 3 days of delivery with a photo of the parcel.",
      "We will send a replacement at no extra cost once we confirm the problem.",
      "Opened or used bottles cannot be returned, for hygiene reasons.",
    ],
  },
  "privacy-policy": {
    title: "Privacy policy",
    body: [
      "This website does not ask you to create an account and does not store your details.",
      "When you order, your name, phone number and address go to us through WhatsApp. We use them only to confirm and deliver your order.",
      "We do not sell or share your details with anyone except the courier that delivers your parcel.",
    ],
  },
};
