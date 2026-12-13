// Mobile menu
const btn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
if (btn && nav) {
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
}

// Footer year
const yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();

// Contact form: front-end only, opens the visitor's email app with details filled in.
// When you add a backend or a form service later, replace this handler.
const form = document.getElementById('quote-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const note = document.getElementById('form-note');
    if (!f.get('name').trim() || !f.get('phone').trim()) {
      note.textContent = 'Please enter your name and phone number.';
      return;
    }
    const body = [
      `Name: ${f.get('name')}`,
      `Phone: ${f.get('phone')}`,
      `City: ${f.get('city')}`,
      `Service: ${f.get('service')}`,
      '',
      f.get('message')
    ].join('\n');
    const EMAIL = 'service@danesgaragedoors.com'; // update when the real email is set
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Quote request from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Opening your email app. If nothing opens, please call us instead.';
  });
}
