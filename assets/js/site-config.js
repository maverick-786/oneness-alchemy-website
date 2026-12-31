/* ==========================================================================
   Oneness Alchemy — Centralized Site Configuration
   Edit these values once to activate live WhatsApp, email delivery & fees.
   ========================================================================== */
window.ONENESS_CONFIG = {
  // Replace "" with Kusumaa's WhatsApp Business number (digits only with country code,
  // e.g. "919876543210"). When empty or placeholder, WhatsApp buttons hide gracefully
  // so visitors never hit a broken chat link.
  whatsappNumber: "",
  defaultWhatsappMessage:
    "Hi Kusumaa, I visited Oneness Alchemy and have a quick question before booking a session.",

  // Optional: Paste a free Formspree (https://formspree.io/f/xxxxxx) or Web3Forms endpoint
  // (https://api.web3forms.com/submit) + accessKey to deliver contact enquiries by email.
  formEndpoint: "",
  web3formsAccessKey: "",

  calendlyUrl: "https://calendly.com/onenessalchemy/30min",

  // Live session fee display (update anytime)
  pricing: {
    INR: {
      intro: "Complimentary",
      introNote: "30-min video call · zero obligation",
      single: "₹2,500",
      singleNote: "per 60-min 1:1 online session",
      pack6: "₹13,500",
      pack6Note: "6 sessions · save ₹1,500 (4 months)"
    },
    USD: {
      intro: "Complimentary",
      introNote: "30-min video call · zero obligation",
      single: "$45",
      singleNote: "per 60-min 1:1 session · global",
      pack6: "$240",
      pack6Note: "6 sessions · save $30 (4 months)"
    }
  }
};
