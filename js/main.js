const year = document.querySelector('#current-year');
year.textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#menu-principal');
const mobile = window.matchMedia('(max-width: 52rem)');

function setMenu(open) {
  navigation.hidden = mobile.matches && !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}

document.documentElement.classList.add('js');
setMenu(false);

mobile.addEventListener('change', () => setMenu(false));
menuToggle.addEventListener('click', () => setMenu(navigation.hidden));

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (mobile.matches && link) {
    const section = document.querySelector(link.hash);
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    setMenu(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});

const brief = document.querySelector('#brief');
brief.hidden = false;

brief.addEventListener('submit', (event) => {
  event.preventDefault();
  const service = brief.elements.namedItem('service').value;
  const description = brief.elements.namedItem('message');
  if (!description.value.trim()) {
    description.setCustomValidity('Cuéntanos brevemente qué necesitas.');
    description.reportValidity();
    return;
  }

  const message = ['Hola Agencia Ruta 7, quisiera consultar por ' + service + '.', '', description.value.trim()].join('\n');
  const destination = new URL('https://wa.me/56993132750');
  destination.searchParams.set('text', message);
  window.location.assign(destination.href);
});

brief.elements.namedItem('message').addEventListener('input', (event) => event.target.setCustomValidity(''));

const loadTikTok = document.querySelector('#tiktok-load');
const tiktokFeed = document.querySelector('#tiktok-feed');
const tiktokStatus = document.querySelector('#tiktok-status');
loadTikTok.hidden = false;

loadTikTok.addEventListener('click', () => {
  loadTikTok.disabled = true;
  tiktokFeed.hidden = false;
  const script = document.createElement('script');
  script.src = 'https://www.tiktok.com/embed.js';
  script.async = true;
  script.addEventListener('error', () => {
    tiktokFeed.hidden = true;
    tiktokStatus.hidden = false;
    tiktokStatus.textContent = 'TikTok no está disponible desde esta conexión.';
    loadTikTok.disabled = false;
    script.remove();
  }, { once: true });
  script.addEventListener('load', () => {
    tiktokStatus.hidden = true;
  }, { once: true });
  document.head.append(script);
});
