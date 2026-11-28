import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://inastudio.eu',
  // страницы Work/About/Contact убраны (19.11.2026) — старые адреса ведут на главную
  // 22.11.2026: страницы проектов перенесены с /work/<проект>/ на /<проект>/ — старые адреса ведут на новые
  redirects: {
    '/work': '/', '/about': '/', '/contact': '/',
    '/work/cendreline': '/abstract-forms/',
    // 28.11.2026: проект Cendreline снят с сайта, вместо него Abstract Forms
    '/cendreline': '/abstract-forms/',
    '/work/abstract-forms': '/abstract-forms/',
    '/work/goutte-d-aigue': '/identity-fitness/',
    // 28.11.2026: проект Goutte d’Aigue снят с сайта, вместо него Identity Fitness
    '/goutte-d-aigue': '/identity-fitness/',
    '/work/identity-fitness': '/identity-fitness/',
    '/work/morning-to-night': '/morning-to-night/',
  },
  // 22.11.2026: стили встраиваются в каждую страницу — после обновления сайта старая страница из кэша
  // браузера (до 10 мин) не ссылается на удалённый CSS-файл и не открывается «без оформления»
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()]
  }
});
