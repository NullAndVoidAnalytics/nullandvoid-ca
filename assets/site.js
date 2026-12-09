{
  // Current year in the footer
  for (const el of document.querySelectorAll('[data-year]')) el.textContent = String(new Date().getFullYear());

  // Mobile menu: close on Escape or after choosing a link
  const menu = document.querySelector('.menu');
  if (menu) {
    menu.addEventListener('click', e => { if (e.target.closest('a')) menu.removeAttribute('open'); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.removeAttribute('open'); menu.querySelector('summary').focus(); } });
  }

  // Contact form: compose an email in the visitor's own mail app (static site, nothing stored)
  const form = document.getElementById('contact-form');
  if (form) {
    const topics = { discovery: 'Discovery call', procurement: 'Procurement documents', support: 'Support', other: 'Enquiry' };
    try {
      const t = new URLSearchParams(location.search).get('topic');
      if (t && topics[t]) form.topic.value = t;
    } catch (e) {}
    const note = document.getElementById('f-note');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = form.name.value.trim(), msg = form.message.value.trim();
      if (!name || !msg) {
        note.textContent = 'Add your name and a few words about the problem, then try again.';
        (name ? form.message : form.name).focus();
        return;
      }
      const org = form.org.value.trim();
      const subject = `${topics[form.topic.value] || 'Enquiry'}: ${org || name}`;
      const body = `${msg}\n\n${name}${org ? '\n' + org : ''}`;
      location.href = `mailto:hello@nullandvoid.ca?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      note.textContent = 'Your email app should now be open with the message filled in. Press send there to reach us. If nothing opened, email hello@nullandvoid.ca directly.';
    });
  }
}
