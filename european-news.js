/* Ippeios Primary School — Pages CMS news integration, pilot v1.
   Add <script defer src="european-news.js"></script> after i18n.js in news.html.
   No credentials, writes only to the DOM, preserves old cards on errors.
*/
(() => {
  'use strict';
  const API = 'https://api.github.com/repos/Dimippeiou/dimippeiou.github.io/contents/content/european-news';
  const grid = document.querySelector('main .grid3');
  if (!grid) return;

  function language() {
    const selected = document.querySelector('.lang-toggle[data-lang="en"][aria-pressed="true"]');
    return selected ? 'en' : 'el';
  }
  function localize(post, greek, english, lang) {
    return (lang === 'en' ? (post[english] || post[greek]) : (post[greek] || post[english])) || '';
  }
  function safeLink(value) {
    if (!value) return null;
    try {
      const url = new URL(value, location.href);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
    } catch { return null; }
  }
  function imageUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return null;
    const v = value.trim();
    if (/^https?:\/\//i.test(v)) return safeLink(v);
    // Pages CMS stores /media/european-news/file.jpg or relative paths.
    return new URL(v.replace(/^\//, ''), location.origin + '/').href;
  }
  function dateLabel(raw, lang) {
    if (!raw) return '';
    const date = new Date(String(raw).slice(0, 10) + 'T12:00:00');
    return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'el-GR', {day:'numeric', month:'long', year:'numeric'}).format(date);
  }
  function render(posts) {
    const lang = language();
    const fragment = document.createDocumentFragment();
    for (const post of posts) {
      const article = document.createElement('article');
      article.className = 'news-card';
      const art = document.createElement('div');
      art.className = 'news-art';
      const src = imageUrl(post.image);
      if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = localize(post, 'title', 'title_en', lang) || '';
        img.loading = 'lazy';
        img.style.cssText = 'display:block;width:100%;height:100%;min-height:180px;max-height:250px;object-fit:cover;border-radius:inherit';
        art.appendChild(img);
      } else {
        art.textContent = '🌍';
      }
      article.appendChild(art);
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = [dateLabel(post.date, lang), post.project].filter(Boolean).join(' · ');
      article.appendChild(badge);
      const h3 = document.createElement('h3');
      h3.textContent = localize(post, 'title', 'title_en', lang);
      article.appendChild(h3);
      const p = document.createElement('p');
      p.textContent = localize(post, 'description', 'description_en', lang);
      article.appendChild(p);
      const link = safeLink(post.link);
      if (link) {
        const anchor = document.createElement('a');
        anchor.href = link;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.textContent = lang === 'en' ? 'Read more' : 'Διαβάστε περισσότερα';
        anchor.style.cssText = 'display:inline-block;margin-top:12px;font-weight:700';
        article.appendChild(anchor);
      }
      fragment.appendChild(article);
    }
    if (posts.length) grid.replaceChildren(fragment);
  }
  async function start() {
    try {
      const listingResponse = await fetch(API, { headers: { Accept: 'application/vnd.github+json' } });
      if (!listingResponse.ok) throw new Error('GitHub API ' + listingResponse.status);
      const listing = await listingResponse.json();
      if (!Array.isArray(listing)) throw new Error('Unexpected collection');
      const files = listing.filter(file => file.type === 'file' && file.name.toLowerCase().endsWith('.json')).slice(0, 100);
      const results = await Promise.allSettled(files.map(async file => {
        const url = new URL(file.download_url);
        if (url.protocol !== 'https:' || url.hostname !== 'raw.githubusercontent.com') throw new Error('Unexpected content host');
        const response = await fetch(url.href);
        if (!response.ok) throw new Error('Cannot fetch ' + file.name);
        return response.json();
      }));
      const posts = results.filter(result => result.status === 'fulfilled').map(result => result.value)
        .filter(post => post && typeof post === 'object' && typeof post.title === 'string')
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
      if (!posts.length) return; // Never replace live cards with an empty list.
      render(posts);
      document.querySelectorAll('.lang-toggle').forEach(button => button.addEventListener('click', () => {
        window.setTimeout(() => render(posts), 80); // After the existing i18n.js handler.
      }));
    } catch (error) {
      console.warn('Ippeios news: keeping original cards; new items unavailable.', error);
    }
  }
  start();
})();
