/* Shimi's Day Spa & Salon: shared details and wiring for every page.
   Every value here comes from shimisdayspa.com (see NOTES.md). */
const SITE = {
  name:    "Shimi's Day Spa & Salon",
  phone:   '(954) 749-2829',
  email:   'info@shimisdayspa.com',
  address: '10191 West Sunrise Boulevard',
  city:    'Plantation, FL 33322',
  hours: [
    ['Tuesday to Friday', '10am to 7pm'],
    ['Saturday', '9am to 7pm'],
  ],
  socials: [
    ['Facebook', 'https://www.facebook.com/ShimisDaySpa/'],
    ['Instagram', 'https://www.instagram.com/shimisdayspa'],
    ['Yelp', 'https://www.yelp.com/biz/shimis-day-spa-plantation'],
  ],
};

const telHref = 'tel:+1' + SITE.phone.replace(/\D/g, '');
const links = {
  tel: telHref,
  email: 'mailto:' + SITE.email,
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(SITE.address + ', ' + SITE.city),
};
document.querySelectorAll('[data-fill]').forEach(el => { el.textContent = SITE[el.dataset.fill] || ''; });
document.querySelectorAll('[data-link]').forEach(el => { el.href = links[el.dataset.link]; });
document.querySelectorAll('[data-hours]').forEach(el => {
  SITE.hours.forEach(([d, t], i) => { if (i) el.append(document.createElement('br')); el.append(d + ': ' + t); });
});
document.querySelectorAll('[data-socials]').forEach(el => {
  SITE.socials.forEach(([label, url]) => {
    const a = document.createElement('a'); a.href = url; a.textContent = label; a.target = '_blank'; a.rel = 'noopener';
    el.append(a);
  });
});
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

/* Mobile menu */
const menu = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
if (menu && nav) {
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', false); menu.textContent = 'Menu'; };
  menu.onclick = () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; };
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
}

/* Demo-only forms: never connected to anything. */
document.querySelectorAll('form[data-demo]').forEach(form => {
  const status = form.querySelector('.status');
  form.onsubmit = e => {
    e.preventDefault(); status.hidden = false;
    if (!form.checkValidity()) { status.textContent = 'Please fill in the required fields.'; form.querySelector(':invalid').focus(); return; }
    status.textContent = 'Demo only: this form is not connected, so nothing was sent. Please call ' + SITE.phone + ' to book.';
  };
});
