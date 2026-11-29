/* Ippeios European News — Spring Garden editorial layout (Pages CMS) */
(() => {
  'use strict';
  const API = 'https://api.github.com/repos/Dimippeiou/dimippeiou.github.io/contents/content/european-news';
  const grid = document.querySelector('main .grid3');
  if (!grid) return;

  const css = `
    .ip-news-intro {max-width:970px;margin:0 auto 34px;text-align:center;padding:18px 12px 8px}
    .ip-news-eyebrow {color:#7558b5;font-size:.81rem;font-weight:800;letter-spacing:.13em;text-transform:uppercase}
    .ip-news-intro h1 {font-size:clamp(2rem,4vw,3.55rem);line-height:1.12;color:#225568;margin:14px auto;letter-spacing:-.025em}
    .ip-news-intro p {font-size:1.08rem;line-height:1.7;color:#496775;margin:0 auto;max-width:690px}
    .ip-news-underline {width:112px;height:7px;margin:23px auto 0;border-radius:20px;background:linear-gradient(90deg,#addf69,#82d5f3,#d5b5f7,#ffb5ce)}
    main:has(.ip-news-intro) > .page-head {display:none!important}
    .ip-news-list {display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;align-items:stretch;width:100%}
    .ip-news-list .ip-feature {grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);background:#fff;overflow:hidden;border:1px solid #ece6f6;border-radius:28px;box-shadow:0 18px 42px rgba(49,70,94,.10);min-height:375px}
    .ip-feature-media {position:relative;min-height:360px;background:linear-gradient(145deg,#dcf6c4,#dbeffb 55%,#f3d9f3);overflow:hidden}
    .ip-feature-media img {width:100%;height:100%;position:absolute;inset:0;object-fit:cover;display:block}
    .ip-feature-media::after {content:'';position:absolute;left:0;bottom:0;right:0;height:65px;background:linear-gradient(0deg,rgba(35,60,67,.12),transparent);pointer-events:none}
    .ip-feature-icon {height:100%;display:flex;align-items:center;justify-content:center;font-size:5rem}
    .ip-feature-copy {padding:clamp(24px,4vw,54px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:12px;background:linear-gradient(145deg,#fff 55%,#fff5fb)}
    .ip-pill {font-weight:750;color:#49614b;background:#eaf7d8;border-radius:22px;padding:8px 13px;font-size:.79rem;line-height:1.5;display:inline-block}
    .ip-feature h2 {font-size:clamp(1.55rem,2.4vw,2.35rem);line-height:1.25;color:#184d61;letter-spacing:-.015em;margin:4px 0}
    .ip-feature p {font-size:1.02rem;line-height:1.75;color:#526b76;margin:0}
    .ip-cta {margin-top:13px;border-radius:25px;padding:12px 19px;background:#d9b7f5;color:#2e315c!important;font-weight:800!important;text-decoration:none!important;display:inline-flex;align-items:center;gap:7px;box-shadow:0 5px 12px rgba(87,55,115,.10)}
    .ip-cta:hover {background:#ca9af1;transform:translateY(-1px)}
    .ip-card {background:#fff;border-radius:23px;overflow:hidden;box-shadow:0 12px 28px rgba(36,71,91,.08);border:1px solid #eee8f5;display:flex;flex-direction:column}
    .ip-card .ip-photo {height:230px;position:relative;background:linear-gradient(125deg,#e1f3cb,#d5eaff,#f6dbea);overflow:hidden}
    .ip-card .ip-photo img {width:100%;height:100%;object-fit:cover}
    .ip-card .ip-card-copy {padding:22px;display:flex;flex:1;flex-direction:column;align-items:flex-start;gap:12px}
    .ip-card h3 {margin:0;color:#184d61;font-size:1.21rem;line-height:1.4}
    .ip-card p {margin:0;color:#526b76;line-height:1.65}
    .ip-card .ip-cta {margin-top:auto}
    .ip-full-article {white-space:pre-line;line-height:1.75;color:#385866;margin-top:8px}
    .ip-full-article p {margin:0 0 1em}
    .ip-full-article p:last-child {margin-bottom:0}
    .ip-news-list .ip-feature {align-items:stretch}
    .ip-news-list .ip-feature:has(.ip-full-article) {grid-template-columns:minmax(0,0.82fr) minmax(0,1.18fr)}
    .ip-news-list .ip-feature {align-items:stretch}
    .ip-feature .ip-full-article {grid-column:1/-1;border-top:1px solid #eee8f5;padding:30px clamp(24px,5vw,65px) 38px;background:white}
    .ip-card .ip-full-article {padding:0 22px 24px}
    .ip-full-article p {margin:0 0 16px!important;line-height:1.85!important;color:#405b67!important;font-size:1rem!important}
    .ip-full-article p:last-child {margin-bottom:0!important}
    .ip-news-summary {font-size:1rem;line-height:1.7}
    @media(max-width:800px){.ip-news-list {grid-template-columns:repeat(2,minmax(0,1fr))}.ip-news-list .ip-feature {grid-template-columns:1fr}.ip-feature-media {min-height:265px}.ip-feature-copy {padding:27px}}
    @media(max-width:540px){.ip-news-list {grid-template-columns:1fr}.ip-feature-media {min-height:240px}.ip-news-intro {margin-bottom:20px}}
    @media(prefers-reduced-motion:reduce){.ip-cta:hover{transform:none}}
  `;

  function language() {
    return document.querySelector('.lang-toggle[data-lang="en"][aria-pressed="true"]') ? 'en' : 'el';
  }
  function localize(post, gr, en, lang) {
    return (lang === 'en' ? (post[en] || post[gr]) : (post[gr] || post[en])) || '';
  }
  function linkUrl(v) {
    if (!v || typeof v !== 'string') return null;
    try { const u=new URL(v,location.href); return ['https:','http:'].includes(u.protocol) ? u.href : null; }
    catch {return null;}
  }
  function imageUrl(v) {
    if (typeof v !== 'string' || !v.trim()) return null;
    const value=v.trim();
    return /^https?:\/\//i.test(value) ? linkUrl(value) : new URL(value.replace(/^\//,''),location.origin+'/').href;
  }
  function dateLabel(raw,lang) {
    if (!raw) return '';
    const date=new Date(String(raw).slice(0,10)+'T12:00:00');
    return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat(lang==='en'?'en-GB':'el-GR',{day:'numeric',month:'long',year:'numeric'}).format(date);
  }
  function tag(name,klass,content) {
    const el=document.createElement(name);
    if (klass) el.className=klass;
    if (content !== undefined && content !== null) el.textContent=content;
    return el;
  }
  function photo(post,feature,lang) {
    const wrap=tag('div',feature?'ip-feature-media':'ip-photo');
    const src=imageUrl(post.image);
    if (src) {
      const img=document.createElement('img'); img.src=src;
      img.alt=(lang === 'en' ? (post.title_en || post.title || post.title_el) : (post.title || post.title_el || post.title_en)) || ''; img.loading=feature?'eager':'lazy';
      img.onerror=()=>{img.remove();wrap.appendChild(tag('div','ip-feature-icon','🌿'));};
      wrap.appendChild(img);
    } else wrap.appendChild(tag('div','ip-feature-icon','🌿'));
    return wrap;
  }
  function articleText(post,lang) {
    return localize(post,'body_el','body_en',lang)
      || localize(post,'content_el','content_en',lang)
      || localize(post,'article_el','article_en',lang)
      || localize(post,'body','body_en',lang)
      || localize(post,'content','content_en',lang)
      || '';
  }
  function paragraphs(parent,content) {
    String(content).split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).forEach(part=>{
      const p=tag('p');
      const pieces=part.split(/(\*\*[^*]+\*\*)/g);
      pieces.forEach(piece=>{
        if(piece.startsWith('**') && piece.endsWith('**'))p.appendChild(tag('strong','',piece.slice(2,-2)));
        else p.appendChild(document.createTextNode(piece));
      });
      parent.appendChild(p);
    });
  }
  function build(post,feature,lang) {
    const root=tag('article',feature?'ip-feature':'ip-card');
    root.appendChild(photo(post,feature,lang));
    const body=tag('div',feature?'ip-feature-copy':'ip-card-copy');
    const meta=[dateLabel(post.date,lang),post.project].filter(Boolean).join('  ·  ');
    if (meta) body.appendChild(tag('span','ip-pill',meta));
    body.appendChild(tag(feature?'h2':'h3','',(lang === 'en' ? (post.title_en || post.title || post.title_el) : (post.title || post.title_el || post.title_en)) || ''));
    const full=articleText(post,lang);
    const description=localize(post,'description','description_en',lang) || localize(post,'summary_el','summary_en',lang);
    if (description) body.appendChild(tag('p','ip-news-summary',description));
    root.appendChild(body);
    if (full) {
      const article=tag('section','ip-full-article');
      paragraphs(article,full);
      root.appendChild(article);
    }
    // Do not link out to the school blog: complete articles display on this page.
    return root;
  }
  let intro=null;
  function render(posts) {
    const lang=language();
    if (!intro) {
      intro=tag('div','ip-news-intro');
      grid.parentElement.insertBefore(intro,grid);
    }
    intro.replaceChildren();
    intro.appendChild(tag('div','ip-news-eyebrow',lang==='en'?'ERASMUS+ & ETWINNING':'ERASMUS+ & ETWINNING'));
    intro.appendChild(tag('h1','',lang==='en'?'Our News':'Τα νέα μας'));
    intro.appendChild(tag('p','',lang==='en'?'Activities, collaborations and experiences from our Erasmus+ and eTwinning projects.':'Δράσεις, συνεργασίες και εμπειρίες από τα ευρωπαϊκά μας προγράμματα Erasmus+ και eTwinning.'));
    intro.appendChild(tag('div','ip-news-underline'));
    grid.classList.add('ip-news-list');
    const frag=document.createDocumentFragment();
    posts.forEach((post,i)=>frag.appendChild(build(post,i===0,lang)));
    grid.replaceChildren(frag);
  }
  async function start() {
    try {
      const r=await fetch(API,{headers:{Accept:'application/vnd.github+json'}});
      if(!r.ok)throw Error('GitHub API '+r.status);
      const listings=await r.json();if(!Array.isArray(listings))throw Error('Invalid collection');
      const entries=listings.filter(f=>f.type==='file'&&f.name.toLowerCase().endsWith('.json')).slice(0,100);
      const results=await Promise.allSettled(entries.map(async f=>{
        const u=new URL(f.download_url);
        if(u.protocol!=='https:'||u.hostname!=='raw.githubusercontent.com')throw Error('Invalid content host');
        const resp=await fetch(u.href);if(!resp.ok)throw Error('Unable to fetch '+f.name);
        return resp.json();
      }));
      const posts=results.filter(x=>x.status==='fulfilled').map(x=>x.value)
        .filter(p=>p&&typeof p==='object'&&(typeof p.title==='string'||typeof p.title_el==='string'))
        .sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
      if(!posts.length)return;
      const style=tag('style');style.textContent=css;document.head.appendChild(style);
      render(posts);
      document.querySelectorAll('.lang-toggle').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>render(posts),80)));
    }catch(e){console.warn('European news: original cards retained',e);}
  }
  start();
})();
