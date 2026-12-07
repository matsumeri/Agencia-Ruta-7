const finder = document.querySelector('#project-finder');
const result = document.querySelector('#finder-result');
const title = document.querySelector('#finder-title');
const description = document.querySelector('#finder-description');
const guide = document.querySelector('#finder-guide');
const contact = document.querySelector('#finder-contact');
const briefForm = document.querySelector('#brief');
let recommendation;
let previousSuggestion;

const recommendations = {
  website: {
    service: 'Desarrollo web',
    goal: 'Publicar o renovar mi sitio',
    guide: 'servicios/desarrollo-web/index.html',
    starting: ['Empieza por las páginas clave', 'Define a quién quieres llegar y qué acción debe poder completar. Prepara una portada, una página de servicio y una vía de contacto que se pueda usar desde el celular.'],
    online: ['Encuentra qué frena a tus visitantes', 'Pídele a alguien que encuentre un servicio y llegue al contacto desde su celular. Usa sus dudas para priorizar los cambios antes de rediseñar.'],
  },
  leads: {
    goal: 'Recibir más consultas',
    starting: ['Prepara una página para captar consultas', 'Elige el servicio que quieres promocionar, explica qué incluye y prueba que tu canal de contacto funcione antes de invertir en publicidad.', 'Desarrollo web', 'servicios/desarrollo-web/index.html'],
    online: ['Revisa de dónde llegan tus consultas', 'Identifica qué páginas ya atraen visitas y prueba si facilitan el contacto. Si falta visibilidad, revisa cómo tus clientes buscan tus servicios antes de aumentar la inversión.', 'SEO', 'servicios/posicionamiento-seo/index.html'],
  },
  store: {
    service: 'Tienda virtual',
    goal: 'Vender por internet',
    guide: 'servicios/tiendas-online/index.html',
    starting: ['Valida una categoría antes de ampliar el catálogo', 'Prepara una muestra de productos con precios, variantes y despacho. Haz una compra de prueba desde el celular antes de sumar más categorías.'],
    online: ['Prueba tu proceso de compra completo', 'Desde el celular, elige un producto, agrega una variante al carrito y llega al pago. Prioriza los pasos donde el cliente tiene que adivinar costos o plazos.'],
  },
  automation: {
    service: 'IA y automatización',
    goal: 'Ahorrar tiempo con automatización',
    guide: 'recursos/automatizacion-con-ia/index.html',
    starting: ['Elige una tarea repetitiva y fácil de revisar', 'Anota qué haces varias veces por semana y cuánto demora. Prueba con una tarea interna y ejemplos ficticios, con una persona que revise el resultado.'],
    online: ['Mide un proceso antes de automatizarlo', 'Elige un flujo como clasificar consultas o preparar borradores. Registra tiempo, retrabajo y errores actuales para comparar el resultado de una prueba pequeña.'],
  },
};

finder.hidden = false;

finder.addEventListener('change', () => {
  recommendation = undefined;
  result.hidden = true;
});

finder.addEventListener('submit', (event) => {
  event.preventDefault();
  const choices = new FormData(finder);
  const stage = choices.get('stage');
  const goal = recommendations[choices.get('goal')];
  const [heading, text, service = goal.service, guideUrl = goal.guide] = goal[stage];

  recommendation = { goal: goal.goal, stage, service };
  title.textContent = heading;
  description.textContent = text;
  guide.href = guideUrl;
  result.hidden = false;
  title.focus();
});

contact.addEventListener('click', () => {
  if (!recommendation) return;
  const stage = recommendation.stage === 'starting' ? 'Estoy empezando' : 'Ya tengo presencia digital';
  const service = briefForm.elements.namedItem('service');
  const message = briefForm.elements.namedItem('message');
  const suggestion = {
    service: recommendation.service,
    message: 'Objetivo: ' + recommendation.goal + '.\nSituación actual: ' + stage + '.\n',
  };
  if (!service.value || service.value === previousSuggestion?.service) service.value = suggestion.service;
  if (!message.value.trim() || message.value === previousSuggestion?.message) {
    message.value = suggestion.message;
    message.setCustomValidity('');
  }
  previousSuggestion = suggestion;
  const contactSection = document.querySelector('#contacto');
  contactSection.tabIndex = -1;
  contactSection.focus({ preventScroll: true });
});
