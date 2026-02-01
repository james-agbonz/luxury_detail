export type FAQItem = {
  question: string;
  answer: string;
  keywords: string[];
};

export const faqEN: FAQItem[] = [
  {
    question: 'What services do you offer?',
    answer: 'We offer premium home cleaning, office cleaning, car detailing, and seasonal tire change services.',
    keywords: ['services', 'offer', 'what', 'do you do'],
  },
  {
    question: 'What areas do you serve?',
    answer: 'We serve Montreal and surrounding areas. Contact us to confirm service availability in your location.',
    keywords: ['areas', 'location', 'service area', 'where', 'montreal'],
  },
  {
    question: 'How do I get a quote?',
    answer: 'Simply fill out our booking form with your requirements, and we\'ll provide a custom estimate tailored to your needs.',
    keywords: ['quote', 'price', 'cost', 'estimate', 'how much'],
  },
  {
    question: 'Do you offer same-day service?',
    answer: 'Same-day service depends on availability. Please contact us directly for urgent requests.',
    keywords: ['same day', 'urgent', 'emergency', 'today', 'asap'],
  },
  {
    question: 'Are your services customizable?',
    answer: 'Yes! All our services are fully custom and tailored to your specific needs and preferences.',
    keywords: ['custom', 'customizable', 'tailored', 'personalized', 'bespoke'],
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept various payment methods including credit cards, debit, and e-transfer. Payment details will be provided with your service estimate.',
    keywords: ['payment', 'pay', 'credit card', 'money', 'cash'],
  },
];

export const faqFR: FAQItem[] = [
  {
    question: 'Quels services offrez-vous?',
    answer: 'Nous offrons des services premium de nettoyage résidentiel, nettoyage de bureaux, esthétique automobile et changement de pneus saisonniers.',
    keywords: ['services', 'offrir', 'quoi', 'que faites-vous'],
  },
  {
    question: 'Quelles zones desservez-vous?',
    answer: 'Nous desservons Montréal et les environs. Contactez-nous pour confirmer la disponibilité du service dans votre région.',
    keywords: ['zones', 'emplacement', 'zone de service', 'où', 'montréal'],
  },
  {
    question: 'Comment obtenir un devis?',
    answer: 'Remplissez simplement notre formulaire avec vos besoins, et nous vous fournirons un devis personnalisé.',
    keywords: ['devis', 'prix', 'coût', 'estimation', 'combien'],
  },
  {
    question: 'Offrez-vous un service le jour même?',
    answer: 'Le service le jour même dépend de la disponibilité. Veuillez nous contacter directement pour les demandes urgentes.',
    keywords: ['jour même', 'urgent', 'urgence', "aujourd'hui", 'vite'],
  },
  {
    question: 'Vos services sont-ils personnalisables?',
    answer: 'Oui! Tous nos services sont entièrement personnalisables et adaptés à vos besoins spécifiques.',
    keywords: ['personnalisable', 'sur mesure', 'adapté', 'personnalisé'],
  },
  {
    question: 'Quels modes de paiement acceptez-vous?',
    answer: 'Nous acceptons divers modes de paiement, y compris cartes de crédit, débit et virement électronique. Les détails de paiement seront fournis avec votre devis.',
    keywords: ['paiement', 'payer', 'carte de crédit', 'argent', 'comptant'],
  },
];

export function findFAQAnswer(query: string, locale: 'en' | 'fr'): string | null {
  const faqs = locale === 'en' ? faqEN : faqFR;
  const normalizedQuery = query.toLowerCase();

  // Find matching FAQ by keywords
  const match = faqs.find((faq) =>
    faq.keywords.some((keyword) => normalizedQuery.includes(keyword.toLowerCase()))
  );

  return match ? match.answer : null;
}
