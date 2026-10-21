export const WHATSAPP_MESSAGES: Record<string, string> = {
  "/management/online-mba-muj": "Hi! I am interested in the Online MBA from Manipal University Jaipur. Can you share more details?",
  "/management/online-mba-smu": "Hi! I am interested in the Online MBA from Sikkim Manipal University. Can you share more details?",
  "/management/online-bba-muj": "Hi! I am interested in the Online BBA from Manipal University Jaipur. Can you share more details?",
  "/it/online-mca-muj": "Hi! I am interested in the Online MCA from Manipal University Jaipur. Can you share more details?",
  "/it/online-mca-smu": "Hi! I am interested in the Online MCA from Sikkim Manipal University. Can you share more details?",
  "/it/online-bca-muj": "Hi! I am interested in the Online BCA from Manipal University Jaipur. Can you share more details?",
  "/commerce/online-bcom-muj": "Hi! I am interested in the Online BCom from Manipal University Jaipur. Can you share more details?",
  "/commerce/online-bcom-smu": "Hi! I am interested in the Online BCom from Sikkim Manipal University. Can you share more details?",
  "/commerce/online-mcom-muj": "Hi! I am interested in the Online MCom from Manipal University Jaipur. Can you share more details?",
  "/commerce/online-mcom-smu": "Hi! I am interested in the Online MCom from Sikkim Manipal University. Can you share more details?",
  "/arts/online-ba-smu": "Hi! I am interested in the Online BA from Sikkim Manipal University. Can you share more details?",
  "/arts/online-ma-english-smu": "Hi! I am interested in the Online MA in English from Sikkim Manipal University. Can you share more details?",
  "/arts/online-ma-economics-muj": "Hi! I am interested in the Online MA in Economics from Manipal University Jaipur. Can you share more details?",
  "/arts/online-ma-sociology-smu": "Hi! I am interested in the Online MA in Sociology from Sikkim Manipal University. Can you share more details?",
  "/arts/online-ma-political-science-smu": "Hi! I am interested in the Online MA in Political Science from Sikkim Manipal University. Can you share more details?",
  "/arts/online-ma-journalism-mass-communication-muj": "Hi! I am interested in the Online MA in Journalism & Mass Communication from Manipal University Jaipur. Can you share more details?",
  "/mba/marketing-management": "Hi, I want to know more about the MBA in Marketing Management programme.",
  "/mba/marketing": "Hi, I want to know more about the MBA in Marketing Management programme.",
  "/mba/digital-marketing": "Hi, I want to know more about the MBA in Digital Marketing programme.",
  "/mba/finance": "Hi, I want to know more about the MBA in Finance programme.",
  "/mba/healthcare-management": "Hi, I want to know more about the MBA in Healthcare Management programme.",
  "/mba/operations": "Hi, I want to know more about the MBA in Operations Management programme.",
  "/mba/operations/": "Hi, I want to know more about the MBA in Operations Management programme.",
  "/mba/operations-management": "Hi, I want to know more about the MBA in Operations Management programme.",
  "/mba/data-science": "Hi, I want to know more about the MBA in Data Science programme.",
  "/mba/data-science/": "Hi, I want to know more about the MBA in Data Science programme.",
  "/mba/data-science-analytics": "Hi, I want to know more about the MBA in Data Science programme.",
  "/mba/business-analytics": "Hi, I want to know more about the MBA in Data Science programme.",
  "/mba/international-business": "Hi, I want to know more about the MBA in International Business programme.",
  "/mba/international-business/": "Hi, I want to know more about the MBA in International Business programme.",
  "/mba/information-systems": "Hi, I want to know more about the MBA in Information Systems programme.",
  "/mba/information-systems/": "Hi, I want to know more about the MBA in Information Systems programme.",
  "/mba/information-systems-management": "Hi, I want to know more about the MBA in Information Systems programme.",
  "/mba/bfsi": "Hi, I want to know more about the MBA in BFSI programme.",
  "/mba/bfsi/": "Hi, I want to know more about the MBA in BFSI programme.",
  "/mba/human-resource": "Hi, I want to know more about the MBA in Human Resource Management programme.",
  "/mba/human-resource/": "Hi, I want to know more about the MBA in Human Resource Management programme.",
  "/mba/human-resource-management": "Hi, I want to know more about the MBA in Human Resource Management programme.",
  "/mba/human-resource-management/": "Hi, I want to know more about the MBA in Human Resource Management programme.",
  "/mba/hr": "Hi, I want to know more about the MBA in Human Resource Management programme.",
  "/mba/hr/": "Hi, I want to know more about the MBA in Human Resource Management programme.",
  "default": "Hi! I am interested in Online Manipal courses. Want to know more."
};

export function getWhatsAppURL(pathnameOrMsg: string) {
  if (pathnameOrMsg.startsWith('Hi')) {
    return `https://wa.me/919986893013?text=${encodeURIComponent(pathnameOrMsg)}`;
  }
  const normalized = pathnameOrMsg.endsWith('/') && pathnameOrMsg.length > 1 ? pathnameOrMsg.slice(0, -1) : pathnameOrMsg;
  const msg = WHATSAPP_MESSAGES[pathnameOrMsg] || WHATSAPP_MESSAGES[normalized] || WHATSAPP_MESSAGES["default"];
  return `https://wa.me/919986893013?text=${encodeURIComponent(msg)}`;
}
