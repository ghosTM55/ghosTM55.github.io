import { mountEnSite } from './character/bootstrap.js?v=9be75da6b8d5';

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  document.body.classList.remove('is-preload');
  mountEnSite();
}
