/* Ippeios Primary School — bilingual content + shared footer on every page. */
(() => {
  'use strict';
  const KEY = 'ippeios-language-choice-v2';
  const LOCALES = ['el', 'en'];
  const dictionary = {};
  const controls = () => document.querySelectorAll('[data-lang]');
  let locale = 'el';
  let ready = false;

  try {
    const explicit = localStorage.getItem(KEY);
    if (LOCALES.includes(explicit)) locale = explicit;
  } catch (error) { /* Greek remains the default */ }

  // One footer template, used by all ten pages.
  // Keys index.text.068–087 and global.euDisclaimer already exist in el.json/en.json.
  const SHARED_FOOTER = "<footer class=\"footer\"><div class=\"container\"><div class=\"footer-grid\"><div><h3><span data-i18n=\"index.text.068\">Δημοτικό Σχολείο Ιππείου</span></h3><p><span data-i18n=\"index.text.069\">Ευρωπαϊκά Προγράμματα · Λέσβος, Ελλάδα</span></p></div><div><h3><span data-i18n=\"index.text.070\">Σελίδες</span></h3><a href=\"index.html\"><span data-i18n=\"index.text.071\">Αρχική</span></a><a href=\"school.html\"><span data-i18n=\"index.text.072\">Το σχολείο</span></a><a href=\"news.html\"><span data-i18n=\"index.text.073\">Νέα</span></a><a href=\"erasmus.html\">Erasmus+</a><a href=\"etwinning.html\">eTwinning</a></div><div><h3><span data-i18n=\"index.text.074\">Περισσότερα</span></h3><a href=\"mobilities.html\"><span data-i18n=\"index.text.075\">Κινητικότητες</span></a><a href=\"gallery.html\"><span data-i18n=\"index.text.076\">Φωτογραφίες</span></a><a href=\"results.html\"><span data-i18n=\"index.text.077\">Αποτελέσματα</span></a><a href=\"history.html\"><span data-i18n=\"index.text.078\">Έργα &amp; διακρίσεις</span></a><a href=\"contact.html\"><span data-i18n=\"index.text.079\">Επικοινωνία</span></a></div><div class=\"external-presence\"><h3><span data-i18n=\"index.text.080\">Σύνδεσμοι &amp; επικοινωνία</span></h3><a href=\"https://blogs.sch.gr/dimippeio/\"><span data-i18n=\"index.text.081\">Σχολικό blog</span></a><a href=\"https://geneusproject.blogspot.com/\"><span data-i18n=\"index.text.082\">Ιστοσελίδα GenEUs</span></a><a href=\"mailto:mail@dim-ippeiou.les.sch.gr\"><span data-i18n=\"index.text.083\">Email σχολείου</span></a><a href=\"tel:+302251093474\"><span data-i18n=\"index.text.084\">Τηλέφωνο</span></a><a href=\"https://www.facebook.com/profile.php?id=100064159476317\" rel=\"noopener noreferrer\" target=\"_blank\"><span data-i18n=\"index.text.085\">Facebook σχολείου</span></a></div></div><div class=\"copyright\"><span data-i18n=\"index.text.086\">© 2026 Δημοτικό Σχολείο Ιππείου · Ευρωπαϊκά προγράμματα</span></div><p class=\"site-credit\"><span data-i18n=\"index.text.087\">Δημιουργία ιστοσελίδας: Καράμπελα Πηνελόπη, Εκπαιδευτικός ΠΕ70 · Διευθύντρια Δημοτικού Σχολείου Ιππείου</span></p></div><p class=\"eu-disclaimer\" data-i18n=\"global.euDisclaimer\">Με την επιχορήγηση της Ευρωπαϊκής Ένωσης. Ωστόσο, οι απόψεις και οι γνώμες που διατυπώνονται εκφράζουν αποκλειστικά τις απόψεις των συντακτών και δεν αντιπροσωπεύουν κατ’ ανάγκη τις απόψεις της Ευρωπαϊκής Ένωσης ή του Ιδρύματος Κρατικών Υποτροφιών (ΙΚΥ). Ούτε η Ευρωπαϊκή Ένωση ούτε η χορηγούσα αρχή μπορούν να θεωρηθούν υπεύθυνες γι’ αυτές.</p></footer>";
  function installSharedFooter() {
    const oldFooter = document.querySelector('footer.footer');
    if (!oldFooter) return;
    const template = document.createElement('template');
    template.innerHTML = SHARED_FOOTER;
    const newFooter = template.content.querySelector('footer.footer');
    if (newFooter) oldFooter.replaceWith(newFooter);
  }

  function render(target) {
    if (!ready || !LOCALES.includes(target)) return;
    const words = dictionary[target];
    document.documentElement.lang = target;
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const message = words[node.getAttribute('data-i18n')];
      if (typeof message === 'string') node.textContent = message;
    });
    for (const name of ['alt','title','placeholder','aria-label','content']) {
      document.querySelectorAll('[data-i18n-' + name + ']').forEach(node => {
        const key = node.getAttribute('data-i18n-' + name);
        if (typeof words[key] === 'string') node.setAttribute(name,words[key]);
      });
    }
    const t = document.querySelector('title[data-i18n-attr-text]');
    if (t && typeof words[t.dataset.i18nAttrText] === 'string') document.title = words[t.dataset.i18nAttrText];
    controls().forEach(button => {
      const chosen = button.dataset.lang === target;
      button.classList.toggle('selected',chosen);
      button.setAttribute('aria-pressed',String(chosen));
    });
    locale=target;
  }

  async function start() {
    installSharedFooter();
    controls().forEach(button => button.addEventListener('click', () => {
      if (!ready) return;
      const target=button.dataset.lang;
      if (!LOCALES.includes(target)) return;
      try { localStorage.setItem(KEY,target); } catch (_) {}
      render(target);
    }));
    try {
      const [el,en] = await Promise.all(LOCALES.map(lang =>
        fetch('./'+lang+'.json', {cache:'no-cache'}).then(response => {
          if (!response.ok) throw new Error(lang + ': HTTP ' + response.status);
          return response.json();
        })
      ));
      dictionary.el=el;
      dictionary.en=en;
      ready=true;
      render(locale);
    } catch(error) {
      document.documentElement.lang='el';
      controls().forEach(button => { button.disabled=true; button.title='Translation temporarily unavailable'; });
      console.error('Ippeios translations could not be loaded',error);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
