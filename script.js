const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// Lightbox z opisem realizacji
const lightbox = document.getElementById('lightbox');
const lightboxCaption = document.getElementById('lightbox-caption');
document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    lightboxCaption.textContent = item.dataset.caption;
    lightbox.showModal();
  });
});
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });

// Pasek cookies – zapamiętuje zgodę w localStorage
const cookieBar = document.getElementById('cookie-bar');
if (!localStorage.getItem('cookie-accepted')) {
  cookieBar.hidden = false;
}
document.getElementById('cookie-ok').addEventListener('click', () => {
  localStorage.setItem('cookie-accepted', '1');
  cookieBar.hidden = true;
});
