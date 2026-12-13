import { useEffect } from 'react';
import { config } from '../data/config';

// Updates the tab title and meta tags as people move between pages.
export default function Seo({ title, description, image }) {
  useEffect(() => {
    const full = title ? `${title} | ${config.businessName}` : `${config.businessName} | Cars for sale in Namibia`;
    document.title = full;
    const set = (selector, value) => value && document.querySelector(selector)?.setAttribute('content', value);
    set('meta[name="description"]', description);
    set('meta[property="og:title"]', full);
    set('meta[property="og:description"]', description);
    set('meta[property="og:image"]', new URL(image || '/share.jpg', window.location.origin).href);
    set('meta[property="og:url"]', window.location.href);
  }, [title, description, image]);
  return null;
}
