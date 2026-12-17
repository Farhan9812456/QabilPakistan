// Turns the values in src/config.ts into safe, ready-to-use links.
// A value typed without "https://" must not turn into a broken link.
import { config } from '../config';

function webUrl(value: string): string {
  const url = value.trim();
  if (!url) return '';
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

// wa.me needs digits only, starting with the country code.
function whatsappDigits(value: string): string {
  const digits = value.replace(/\D/g, '').replace(/^00/, '');
  return digits.replace(/^0(?=3\d{9}$)/, '92');
}

export const siteUrl = webUrl(config.siteUrl).replace(/\/+$/, '');
export const notifyFormUrl = webUrl(config.notifyFormUrl);

export const stores = {
  play: webUrl(config.playStoreUrl),
  ios: webUrl(config.appStoreUrl),
};

// Which stores the app is in. Picks the matching sentence in the text files.
export const availability =
  stores.play && stores.ios ? 'both' : stores.play ? 'play' : stores.ios ? 'ios' : 'none';

export const email = config.contactEmail.trim();

const whatsapp = whatsappDigits(config.whatsappNumber);
export const whatsappUrl = whatsapp ? `https://wa.me/${whatsapp}` : '';
export const whatsappLabel = config.whatsappNumber.trim();

const socialNames = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
  x: 'X',
};

export const socialLinks = Object.entries(socialNames)
  .map(([key, name]) => ({ name, url: webUrl(config.social[key as keyof typeof socialNames]) }))
  .filter((link) => link.url);
