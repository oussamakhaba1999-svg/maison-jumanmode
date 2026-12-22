export const BRAND_NAME = 'Maison Jumanmode';

export const NAV_LINKS = [
  { to: '/shop', label: 'Handmade bags' },
  { to: '/bridal', label: 'Bridal' },
  { to: '/about', label: 'Our story' },
  { to: '/contact', label: 'Contact' },
];

export const socialLinks = {
  instagram: 'https://www.instagram.com/jumanmode1',
  facebook: 'https://www.facebook.com/profile.php?id=61557161014632',
  whatsapp: 'https://wa.me/212620244208',
};

/** WhatsApp link with the message already written. */
export const whatsapp = (text) => `${socialLinks.whatsapp}?text=${encodeURIComponent(text)}`;
