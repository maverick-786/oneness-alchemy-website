/* ==========================================================================
   Oneness Alchemy — Centralized Site Configuration
   Edit these single values once to update links, forms & pricing sitewide.
   ========================================================================== */
window.ONENESS_CONFIG = {
  // Replace with Kusumaa's WhatsApp Business number (digits only, with country code, e.g. "919876543210")
  whatsappNumber: "91XXXXXXXXXX",
  defaultWhatsappMessage:
    "Hi Kusumaa, I visited Oneness Alchemy and have a quick question before booking a session.",

  // Optional: Paste a free Formspree (https://formspree.io/f/xxxxxx) or Web3Forms endpoint
  // (https://api.web3forms.com/submit) + accessKey to receive form submissions by email.
  formEndpoint: "",
  web3formsAccessKey: "",

  calendlyUrl: "https://calendly.com/onenessalchemy/30min",

  // Indicative session pricing (update anytime to match current fee schedule)
  pricing: {
    INR: {
      intro: "Complimentary",
      introNote: "30-minute introductory clarity call",
      single: "₹2,500",
      singleNote: "per 60-min 1:1 online session",
      pack6: "₹13,500",
      pack6Note: "6 sessions (save ₹1,500) · valid 4 months"
    },
    USD: {
      intro: "Complimentary",
      introNote: "30-minute introductory clarity call",
      single: "$45",
      singleNote: "per 60-min 1:1 online session (NRI / Global)",
      pack6: "$240",
      pack6Note: "6 sessions (save $30) · valid 4 months"
    }
  }
};
