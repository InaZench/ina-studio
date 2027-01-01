import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://inastudio.eu',
  // страницы Work/About/Contact убраны (19.11.2026) — старые адреса ведут на главную
  // 22.11.2026: страницы проектов перенесены с /work/<проект>/ на /<проект>/ — старые адреса ведут на новые
  redirects: {
    '/work': '/', '/about': '/', '/contact': '/',
    '/work/cendreline': '/cendreline-goutte-d-aigue/',
    // 28.11.2026: проект Cendreline снят с сайта; 01.01.2027 — новая работа Cendreline & Goutte d’Aigue
    '/cendreline': '/cendreline-goutte-d-aigue/',
    '/work/abstract-forms': '/5-ai-agents/',
    // 01.01.2027: проект Abstract Forms снят с сайта
    '/abstract-forms': '/5-ai-agents/',
    '/work/goutte-d-aigue': '/cendreline-goutte-d-aigue/',
    // 28.11.2026: проект Goutte d’Aigue снят с сайта; 01.01.2027 — новая работа Cendreline & Goutte d’Aigue
    '/goutte-d-aigue': '/cendreline-goutte-d-aigue/',
    '/work/identity-fitness': '/while-he-sleeps/',
    // 01.01.2027: проект Identity Fitness снят с сайта, вместо него While He Sleeps
    '/identity-fitness': '/while-he-sleeps/',
    '/work/morning-to-night': '/morning-to-night/',
    // 01.01.2027: проект Jewellery Film снят с сайта, вместо него Cendreline & Goutte d’Aigue
    '/jewellery-film': '/cendreline-goutte-d-aigue/',
  },
  // 22.11.2026: стили встраиваются в каждую страницу — после обновления сайта старая страница из кэша
  // браузера (до 10 мин) не ссылается на удалённый CSS-файл и не открывается «без оформления»
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()]
  }
});
