export const appConfig = {
  brandName: "BANGLADESH GOLD",
  establishedYear: "2018",
  location: {
    lat: 23.6148,
    lng: 90.4998,
    fullAddress: "A.C. Dhar Road, Kali Bazar, Kazi Bhaban (1st Floor), Narayanganj-1400, Bangladesh",
    mapsIframeUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.5512217112044!2d90.4975574!3d23.6146039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b10f5b9d3bdf%3A0xe5eb6c4495c3b999!2sKali%20Bazar%2C%20Narayanganj!5e0!3m2!1sen!2sbd!4v1716315200000!5m2!1sen!2sbd",
  },
  contact: {
    primaryPhone: "+8801711665518",
    whatsappNumber: "8801711665518",
    hotlines: ["+8801711665518", "+8801912789056", "+8801629880022"],
    emails: ["info@bangladeshgold.com", "assay@bangladeshgold.com"],
  },
  social: {
    facebook: "https://facebook.com/bangladeshgold",
    linkedin: "https://linkedin.com/company/bangladeshgold",
    twitter: "https://twitter.com/bangladeshgold",
  },
  whatsappTemplate: (lang: 'bn' | 'en', text?: string) => {
    const defaultText = lang === 'bn' 
      ? "আসসালামু আলাইকুম, আমি বাংলাদেশ গোল্ড টেস্টিং ল্যাবে স্বর্ণের পিউরিটি / বিশুদ্ধতা পরীক্ষা নিয়ে জানতে চাই।"
      : "Hello, I would like to inquire about the gold purity testing and hallmark verification at Bangladesh Gold.";
    return `https://wa.me/8801711665518?text=${encodeURIComponent(text || defaultText)}`;
  },
  galleryImages: [
    {
      id: 1,
      titleKey: "German XRF Spectrometer",
      categoryKey: "Machinery",
      src: "https://picsum.photos/seed/goldxrf/800/600",
    },
    {
      id: 2,
      titleKey: "Precision Weighing Station",
      categoryKey: "Diagnostics",
      src: "https://picsum.photos/seed/goldscale/800/600",
    },
    {
      id: 3,
      titleKey: "Specific Gravity Assay",
      categoryKey: "Science",
      src: "https://picsum.photos/seed/golddensity/800/600",
    },
    {
      id: 4,
      titleKey: "Gold Pine Verification",
      categoryKey: "Materials",
      src: "https://picsum.photos/seed/goldpine/800/600",
    },
    {
      id: 5,
      titleKey: "Micro-Inspection Optics",
      categoryKey: "Analysis",
      src: "https://picsum.photos/seed/goldscope/800/600",
    },
    {
      id: 6,
      titleKey: "Secure Vault Vaulting",
      categoryKey: "Infrastructure",
      src: "https://picsum.photos/seed/goldvault/800/600",
    }
  ]
};
export type AppConfig = typeof appConfig;
