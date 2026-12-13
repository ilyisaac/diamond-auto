import { config } from './config';
import { carName, money, carPath } from './helpers';

export const whatsappLink = (message) =>
  `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const generalMessage = 'Hello, I am looking for a car. Can you help me?';

// The reference number tells you which car the buyer means (useful for your lead records).
export const carMessage = (c) =>
  `Hello, I am interested in the ${c.year} ${carName(c)} (${money(c.price)}, ref ${c.id}) listed on your website. Is it still available?\n${window.location.origin}${carPath(c)}`;
