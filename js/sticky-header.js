const stickyHeader = document.querySelector('.site-header');
const headerBrand = stickyHeader.querySelector('.brand');
const darkSections = document.querySelectorAll('.hero, .sectors, .contact, .article-heading, .site-footer');
let headerFrame = 0;

function updateHeaderContrast() {
  headerFrame = 0;
  const headerBounds = stickyHeader.getBoundingClientRect();
  const brand = headerBrand.getBoundingClientRect();
  // Use the first row so opening the mobile menu does not change the sampled section.
  const menuOpen = stickyHeader.querySelector('.menu-toggle[aria-expanded="true"]');
  const firstRowBottom = brand.bottom + brand.top - headerBounds.top;
  const sample = (menuOpen ? firstRowBottom : headerBounds.bottom) + 2;
  const overDark = Array.from(darkSections).some((section) => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= sample && bounds.bottom > sample;
  });

  stickyHeader.dataset.contrast = overDark ? 'light' : 'dark';
}

function scheduleHeaderContrast() {
  if (!headerFrame) headerFrame = window.requestAnimationFrame(updateHeaderContrast);
}

updateHeaderContrast();
window.addEventListener('scroll', scheduleHeaderContrast, { passive: true });
window.addEventListener('resize', scheduleHeaderContrast);
window.addEventListener('pageshow', scheduleHeaderContrast);
const contentObserver = new ResizeObserver(scheduleHeaderContrast);
contentObserver.observe(document.querySelector('main'));
