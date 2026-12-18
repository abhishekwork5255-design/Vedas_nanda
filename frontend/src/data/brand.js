/**
 * Central Brand, Corporate Registration & Contact Details for Vedas Ananda
 * Sourced from the Official Vedas Ananda Corporate Profile
 */
export const BRAND = {
  name: 'Vedas Ananda',
  tagline: 'Pure Ayurveda, Timeless Wellness',
  subtitleTagline: 'Pure Ayurvedic & Herbal Formulations',
  sealTagline: 'Rooted in Ancient Botanical Wisdom, Crafted for Modern Holistic Wellness',
  founder: 'Narendra Rana',
  director: 'Mr. Ankur Chansoliya',
  establishedDate: '2025',
  registrationNumber: 'UP-29-0208454',
  teamStrength: '10 Dedicated Employees',
  manufacturingPartner: 'M-Global Nutraceuticals',
  manufacturingLicense: '10019051002901',
  phoneDisplay: '+91 9540042665',
  phoneHref: 'tel:+919540042665',
  whatsappNumber: '919540042665',
  emails: ['vedasananda@gmail.com', 'vedasnanda95@gmail.com'],
  address:
    'Vijay Nagar Sector-11, A-Block, Nagar Nigam Zone-6, Ghaziabad, Uttar Pradesh - 201009',
  hours: 'Mon – Sat: 9:30 AM – 7:30 PM IST',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Vijay+Nagar+Sector+11,+Ghaziabad,+Uttar+Pradesh+201009&t=&z=14&ie=UTF8&iwloc=&output=embed',
  logo: '/images/logo.jpg',
  heroBanner: '/images/v-detox-agni.jpg',
  heroFallback:
    'https://images.unsplash.com/photo-1611073615830-9f76902c10fe?auto=format&fit=crop&w=1600&q=80',
};

/**
 * Helper to generate a pre-filled WhatsApp enquiry link.
 */
export function getWhatsAppUrl(customText) {
  const defaultMsg =
    'Hello Vedas Ananda, I would like to enquire about your Ayurvedic products and wellness guidance.';
  const text = encodeURIComponent(customText || defaultMsg);
  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
}
