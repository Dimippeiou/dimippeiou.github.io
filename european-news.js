/* Ippeios European News — Spring Garden editorial layout (Pages CMS) */
(() => {
  'use strict';
  const API = 'https://api.github.com/repos/Dimippeiou/dimippeiou.github.io/contents/content/european-news';
  const ERASMUS_FULL_EL = "Στο πλαίσιο της έναρξης του ευρωπαϊκού προγράμματος **Erasmus+ KA122-SCH “Sustainable Tourism Starts at School”**, πραγματοποιήθηκε στο σχολείο μας ενημερωτική παρουσίαση προς τον Σύλλογο Διδασκόντων και τους γονείς και κηδεμόνες των μαθητών.\n\nΚατά τη διάρκεια της συνάντησης παρουσιάστηκαν οι βασικοί στόχοι του προγράμματος, οι δράσεις που θα υλοποιηθούν και ο τρόπος με τον οποίο το Erasmus+ θα ενταχθεί ουσιαστικά στην καθημερινή σχολική ζωή.\n\nΙδιαίτερη έμφαση δόθηκε στη **Whole-School Approach**, καθώς το πρόγραμμα δεν αφορά μόνο μια ομάδα μαθητών ή εκπαιδευτικών, αλλά ολόκληρη τη σχολική κοινότητα. Όλες οι τάξεις θα συμμετέχουν, με δραστηριότητες προσαρμοσμένες στην ηλικία των μαθητών, ώστε η βιωσιμότητα, η προστασία του περιβάλλοντος, η πολιτιστική κληρονομιά και η ενεργός πολιτειότητα να γίνουν μέρος της μαθησιακής εμπειρίας σε όλο το σχολείο.\n\nΟ σχεδιασμός του προγράμματος οργανώνεται γύρω από δύο βασικές μαθησιακές αποστολές, τις **Missions**. Στην πρώτη, **“We Become Responsible Visitors”**, οι μαθητές θα γνωρίσουν τι σημαίνει να είμαστε υπεύθυνοι επισκέπτες, να σεβόμαστε τον τόπο, τους ανθρώπους, το περιβάλλον και την πολιτιστική κληρονομιά. Στη δεύτερη, **“Building the Future Together”**, θα περάσουν από την ατομική υπευθυνότητα στη συλλογική δράση, αναζητώντας τρόπους με τους οποίους ένας τόπος μπορεί να γίνει πιο βιώσιμος, πιο προσβάσιμος και πιο φιλικός για όλους.\n\nΠαράλληλα με το Erasmus+, το σχολείο μας θα υλοποιήσει και **έργο eTwinning**, άμεσα συνδεδεμένο με το ίδιο παιδαγωγικό πλαίσιο. Μέσα από το eTwinning οι μαθητές θα έρθουν σε επαφή και θα συνεργαστούν με συνομηλίκους τους από ευρωπαϊκά σχολεία, θα ανταλλάξουν ιδέες και εμπειρίες και θα εργαστούν πάνω στις ίδιες θεματικές που αναπτύσσονται και στο Erasmus+.\n\nΜε αυτόν τον τρόπο, το eTwinning λειτουργεί ως ένα σταθερό ευρωπαϊκό περιβάλλον επικοινωνίας και συνεργασίας και συμπληρώνει τις δράσεις του Erasmus+, δίνοντας ακόμη περισσότερες ευκαιρίες στους μαθητές να γνωρίσουν άλλους πολιτισμούς, να αναπτύξουν ψηφιακές και κοινωνικές δεξιότητες και να αισθανθούν ενεργά μέλη μιας ευρύτερης ευρωπαϊκής κοινότητας.\n\nΣτόχος μας είναι το πρόγραμμα να μην αποτελέσει απλώς μια σειρά επιμέρους δράσεων, αλλά μια κοινή μαθησιακή πορεία για μαθητές, εκπαιδευτικούς και οικογένειες. Μέσα από το **Erasmus+, το eTwinning, τις Missions και τη Whole-School Approach**, επιδιώκουμε να καλλιεργήσουμε στα παιδιά την υπευθυνότητα, τη συνεργασία, τον σεβασμό στον τόπο και στο περιβάλλον και, κυρίως, την πεποίθηση ότι μπορούν και τα ίδια να συμβάλουν σε ένα πιο βιώσιμο μέλλον.";
  const ERASMUS_FULL_EN = "As part of the launch of the European programme **Erasmus+ KA122-SCH “Sustainable Tourism Starts at School”**, our school held an information presentation for the teaching staff and the parents and guardians of our pupils.\n\nDuring the meeting, we presented the programme’s main objectives, the activities to be implemented and the ways in which Erasmus+ will become an integral part of everyday school life.\n\nParticular emphasis was placed on the **Whole-School Approach**: the programme is not limited to one group of pupils or teachers but involves the entire school community. Every class will take part in age-appropriate activities so that sustainability, environmental protection, cultural heritage and active citizenship become part of learning throughout the school.\n\nThe programme is organised around two main learning missions, the **Missions**. In the first, **“We Become Responsible Visitors”**, pupils will explore what it means to be responsible visitors who respect places, people, the environment and cultural heritage. In the second, **“Building the Future Together”**, they will move from individual responsibility to collective action, looking for ways to make places more sustainable, accessible and welcoming to everyone.\n\nAlongside Erasmus+, our school will also implement an **eTwinning project** closely linked to the same educational framework. Through eTwinning, pupils will communicate and collaborate with peers in other European schools, exchange ideas and experiences and work on the same themes explored through Erasmus+.\n\nIn this way, eTwinning provides an ongoing European setting for communication and collaboration. It complements the Erasmus+ activities and gives pupils further opportunities to discover other cultures, develop digital and social skills and feel part of a wider European community.\n\nOur aim is for the programme to be more than a series of separate activities: we want it to become a shared learning journey for pupils, teachers and families. Through **Erasmus+, eTwinning, the Missions and the Whole-School Approach**, we seek to nurture responsibility, collaboration, respect for our local community and environment and, above all, pupils’ belief that they themselves can contribute to a more sustainable future.";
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
    .ip-feature .ip-full-article {grid-column:1/-1;padding:clamp(24px,4vw,48px);background:white;border-top:1px solid #eee8f5;max-width:100%;}
    .ip-full-article p {margin:0 0 1.15em;color:#364f5c;line-height:1.9;font-size:1.04rem;}
    .ip-full-article p:last-child {margin-bottom:0}
    .ip-full-article strong {font-weight:750;color:#254c5c}
    @media(max-width:800px){.ip-news-list {grid-template-columns:repeat(2,minmax(0,1fr))}.ip-news-list .ip-feature {grid-template-columns:1fr}.ip-feature-media {min-height:265px}.ip-feature-copy {padding:27px}}
    @media(max-width:540px){.ip-news-list {grid-template-columns:1fr}.ip-feature-media {min-height:240px}.ip-news-intro {margin-bottom:20px}}
    @media(prefers-reduced-motion:reduce){.ip-cta:hover{transform:none}}
  `;

  let chosenLanguage = null;
  function language() {
    if (chosenLanguage) return chosenLanguage;
    const rootLang = document.documentElement.lang.toLowerCase();
    if (rootLang === 'el' || rootLang.startsWith('el-')) return 'el';
    if (rootLang === 'en' || rootLang.startsWith('en-')) return 'en';
    const selected = document.querySelector('.lang-toggle.active, .lang-toggle[aria-pressed="true"], .lang-toggle[aria-current="true"]');
    if (selected) return selected.dataset.lang === 'en' ? 'en' : 'el';
    return 'el';
  }
  function appendRichText(container, rich) {
    for (const paragraph of String(rich || '').split(/\n\s*\n/)) {
      if (!paragraph.trim()) continue;
      const p=tag('p');
      paragraph.split(/(\*\*[^*]+\*\*)/g).forEach(part=>{
        if (part.startsWith('**') && part.endsWith('**')) p.appendChild(tag('strong','',part.slice(2,-2)));
        else p.appendChild(document.createTextNode(part));
      });
      container.appendChild(p);
    }
  }
  function isErasmusLaunch(post) {
    const title=String(post.title||'').toLowerCase();
    return title.includes('ανοίγει ένα ευρωπαϊκό ταξίδι') || title.includes('erasmus+ και το etwinning') || title.includes('european journey through erasmus');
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
      img.alt=localize(post,'title','title_en',lang); img.loading=feature?'eager':'lazy';
      img.onerror=()=>{img.remove();wrap.appendChild(tag('div','ip-feature-icon','🌿'));};
      wrap.appendChild(img);
    } else wrap.appendChild(tag('div','ip-feature-icon','🌿'));
    return wrap;
  }
  function readMore(post,lang) {
    const href=linkUrl(post.link);
    if (!href) return null;
    const a=tag('a','ip-cta',lang==='en'?'Read the full story  →':'Διαβάστε την ιστορία  →');
    a.href=href;
    if (new URL(href).origin!==location.origin) {a.target='_blank';a.rel='noopener noreferrer';}
    return a;
  }
  function build(post,feature,lang) {
    const root=tag('article',feature?'ip-feature':'ip-card');
    root.appendChild(photo(post,feature,lang));
    const body=tag('div',feature?'ip-feature-copy':'ip-card-copy');
    const meta=[dateLabel(post.date,lang),post.project].filter(Boolean).join('  ·  ');
    if (meta) body.appendChild(tag('span','ip-pill',meta));
    body.appendChild(tag(feature?'h2':'h3','',localize(post,'title','title_en',lang)));
    const isLaunch = isErasmusLaunch(post);
    const full = isLaunch ? (lang==='en' ? ERASMUS_FULL_EN : ERASMUS_FULL_EL)
      : (lang==='en' ? (post.body_en || post.body || post.content_en || post.content) : (post.body_el || post.body || post.content_el || post.content));
    if (!full) {
      const description=localize(post,'description','description_en',lang);
      if (description) body.appendChild(tag('p','',description));
    }
    if (!isLaunch && !full) {
      const a=readMore(post,lang);if (a)body.appendChild(a);
    }
    root.appendChild(body);
    if (full) {
      const detail=tag('div','ip-full-article');
      appendRichText(detail,full);
      root.appendChild(detail);
    }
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
    intro.appendChild(tag('div','ip-news-eyebrow',lang==='en'?'EUROPEAN SCHOOL NEWS':'ΕΥΡΩΠΑΪΚΑ ΣΧΟΛΙΚΑ ΝΕΑ')); 
    intro.appendChild(tag('h1','',lang==='en'?'Our News':'Τα νέα μας'));
    intro.appendChild(tag('p','',lang==='en'?'Moments, collaborations and achievements from our Erasmus+ and eTwinning projects.':'Στιγμές, συνεργασίες και δημιουργίες από τα ευρωπαϊκά μας προγράμματα Erasmus+ και eTwinning.'));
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
        .filter(p=>p&&typeof p==='object'&&typeof p.title==='string')
        .sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
      if(!posts.length)return;
      const style=tag('style');style.textContent=css;document.head.appendChild(style);
      render(posts);
      document.querySelectorAll('.lang-toggle').forEach(b=>b.addEventListener('click',()=>{ chosenLanguage = b.dataset.lang === 'en' ? 'en' : 'el'; setTimeout(()=>render(posts),80); }));
    }catch(e){console.warn('European news: original cards retained',e);}
  }
  start();
})();
