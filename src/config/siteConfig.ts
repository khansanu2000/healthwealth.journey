/**
 * Editable site configuration for Health & Wealth Journey.
 * Replace WHATSAPP_NUMBER with your active WhatsApp number using
 * country code + phone digits only (no "+", spaces, or dashes).
 * Example for an Indian number: "919876543210"
 */
export const WHATSAPP_NUMBER = '918591603392';

export const SITE_CONFIG = {
  brandName: 'Health & Wealth Journey',
  practitionerName: 'Selwyn Dias',
  practitionerRole: 'Nutritionist',
  location: 'Mumbai, India',
  whatsappDisplay: '+91 8591603392',
  instagramHandle: '@healthwealth.journey',
  instagramUrl: 'https://www.instagram.com/healthwealth.journey',
  images: {
    logo: '/assets/logo.png',
    logoLight: '/assets/logo-light.png',
    hero: '/src/assets/images/hero_indian_thali_1798023882785.jpg',
    about: '/src/assets/images/about_consultation_still_1798023004003.jpg',
    tipHydration: '/src/assets/images/tip_hydration_water_1798023003946.jpg',
    tipSkinFoods: '/src/assets/images/indian_skin_foods_1798023882230.jpg',
    tipBalancedPlate: '/src/assets/images/tip_balanced_plate_1798023006101.jpg',
    foodBreakfast: '/src/assets/images/indian_breakfast_1798023884014.jpg',
    foodLunch: '/src/assets/images/indian_lunch_1798023883410.jpg',
    foodSnack: '/src/assets/images/indian_snack_1798023884009.jpg',
    foodDinner: '/src/assets/images/indian_dinner_1798023883505.jpg',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}
