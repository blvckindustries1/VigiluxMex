/* Vigilux · chat guiado de cotización
   Hace las preguntas para cotizar con botones y al final abre WhatsApp con todo escrito.
   No da precios ni promete nada fuera de las reglas del negocio. Todo el texto está en TXT y FLOW. */
(() => {
'use strict';
const WA = '522298515460';
const ZONAS = ['Toluca', 'Metepec', 'Zinacantepec', 'Almoloya'];

const TXT = {
  titulo: 'Vigilux',
  sub: 'Te contestamos en minutos',
  hola: '¡Hola! 👋 Te ayudo a armar tu cotización en menos de un minuto.',
  queBuscas: '¿Qué te gustaría hacer?',
  precio: 'Cada sistema se cotiza a la medida y el precio es todo incluido: equipo, instalación, configuración y garantía. Varía según la cantidad de cámaras, la calidad del equipo, el tipo de instalación, la distancia de cableado y el almacenamiento.',
  precio2: 'Con 6 preguntas rápidas te armamos tu cotización. ¿Empezamos?',
  incluye: 'Nuestros sistemas son llave en mano: cámaras HiLook o Hikvision, grabador y disco duro, instalación, configuración, la app para verlas en tu celular y garantía de instalación por escrito.',
  zonas: 'Atendemos Toluca, Metepec, Zinacantepec y Almoloya.',
  marcas: 'Trabajamos con Hikvision para negocios y proyectos profesionales, y HiLook para casas. Equipo de marca, nada genérico.',
  garantia: 'Sí. Toda instalación lleva garantía por escrito en tu contrato. En la visita te explicamos qué cubre y por cuánto tiempo.',
  visita: 'Primero vamos a tu casa o negocio, revisamos los puntos a cubrir y medimos. Con eso te damos tu cotización exacta y, si te late, agendamos la instalación.',
  celular: 'Sí. Configuramos todo para que veas tus cámaras en vivo y las grabaciones desde tu celular, estés donde estés.',
  fueraZona: 'Por ahora solo atendemos Toluca, Metepec, Zinacantepec y Almoloya. Si quieres, déjanos tus datos por WhatsApp y te avisamos cuando lleguemos a tu zona.',
  nombre: '¿A nombre de quién hacemos la cotización?',
  nombrePh: 'Tu nombre',
  listo: '¡Listo! Toca el botón y se abre WhatsApp con tu información ya escrita. Solo dale enviar.',
  enviar: 'Enviar por WhatsApp',
  reiniciar: 'Empezar de nuevo',
  humano: 'Claro, te pasamos directo a WhatsApp con nuestro equipo.',
};

/* Cada paso: mensaje(s) del bot + opciones. "key" guarda la respuesta. "next" decide a dónde sigue. */
const FLOW = {
  inicio: { say: [TXT.hola, TXT.queBuscas], opts: [
    ['📹 Cotizar cámaras', 'propiedad'],
    ['🛡️ Otros servicios', 'servicio'],
    ['❓ Tengo una duda', 'dudas'],
    ['💬 Hablar con alguien', 'humano'],
  ]},
  dudas: { say: ['¿Qué te gustaría saber?'], opts: [
    ['¿Cuánto cuesta?', 'faqPrecio'],
    ['¿Qué incluye?', 'faqIncluye'],
    ['¿En qué zonas están?', 'faqZonas'],
    ['¿Qué marcas usan?', 'faqMarcas'],
    ['¿Tiene garantía?', 'faqGarantia'],
    ['¿Las veo en mi celular?', 'faqCelular'],
    ['¿Cómo es la visita?', 'faqVisita'],
  ]},
  faqPrecio:   { say: [TXT.precio, TXT.precio2], opts: [['Sí, cotizar', 'propiedad'], ['Otra duda', 'dudas']] },
  faqIncluye:  { say: [TXT.incluye], opts: [['Cotizar', 'propiedad'], ['Otra duda', 'dudas']] },
  faqZonas:    { say: [TXT.zonas], opts: [['Cotizar', 'propiedad'], ['Otra duda', 'dudas']] },
  faqMarcas:   { say: [TXT.marcas], opts: [['Cotizar', 'propiedad'], ['Otra duda', 'dudas']] },
  faqGarantia: { say: [TXT.garantia], opts: [['Cotizar', 'propiedad'], ['Otra duda', 'dudas']] },
  faqCelular:  { say: [TXT.celular], opts: [['Cotizar', 'propiedad'], ['Otra duda', 'dudas']] },
  faqVisita:   { say: [TXT.visita], opts: [['Cotizar', 'propiedad'], ['Otra duda', 'dudas']] },

  /* Cotización de cámaras: las 6 preguntas */
  propiedad: { tipo: 'Cámaras', say: ['¿Qué quieres proteger?'], key: 'Propiedad', opts: [
    ['🏠 Casa', 'camaras'], ['🏪 Negocio o local', 'camaras'], ['🏢 Oficina o bodega', 'camaras'], ['Otro', 'camaras'],
  ]},
  camaras: { say: ['¿Cuántas cámaras tienes en mente, más o menos?'], key: 'Cámaras aprox.', opts: [
    ['1 a 2', 'ubicacion'], ['3 a 4', 'ubicacion'], ['5 a 8', 'ubicacion'], ['Más de 8', 'ubicacion'], ['No sé, ayúdenme', 'noSe'],
  ]},
  noSe: { say: ['Sin problema, para eso es la visita 😊 Revisamos entradas, patio, cochera y zonas oscuras y te recomendamos cuántas necesitas.'], opts: [['Va, sigamos', 'ubicacion']] },
  ubicacion: { say: ['¿Las cámaras irían adentro, afuera o en los dos?'], key: 'Ubicación', opts: [
    ['Interior', 'audio'], ['Exterior', 'audio'], ['Ambos', 'audio'],
  ]},
  audio: { say: ['¿Te interesa que graben audio?'], key: 'Audio', opts: [
    ['Sí', 'cel'], ['No', 'cel'], ['No sé', 'cel'],
  ]},
  cel: { say: ['¿Quieres verlas desde tu celular?'], key: 'Ver en celular', opts: [
    ['Sí', 'zona'], ['No', 'zona'],
  ]},

  /* Otros servicios */
  servicio: { tipo: 'Otro servicio', say: ['¿Qué servicio te interesa?'], key: 'Servicio', opts: [
    ['Alarmas', 'zona'], ['Monitoreo remoto', 'zona'], ['Cerca eléctrica', 'zona'], ['Videoportero', 'zona'],
    ['Automatización del hogar', 'zona'], ['Instalación eléctrica', 'zona'], ['Mantenimiento o ampliación', 'zona'],
  ]},

  zona: { say: ['¿En qué zona está el lugar?'], key: 'Zona', opts: [
    ...ZONAS.map(z => [z, 'horario']), ['Otra zona', 'fuera'],
  ]},
  fuera: { say: [TXT.fueraZona], opts: [['Dejar mis datos', 'pedirNombre'], ['Empezar de nuevo', 'inicio']] },
  horario: { say: ['Para la visita, ¿qué horario te acomoda mejor?'], key: 'Horario visita', opts: [
    ['Martes a jueves', 'pedirNombre'], ['Viernes a lunes, después de las 6 pm', 'pedirNombre'], ['Lo vemos por WhatsApp', 'pedirNombre'],
  ]},
  pedirNombre: { say: [TXT.nombre], input: 'final' },
  final: { say: [TXT.listo], end: true },
  humano: { say: [TXT.humano], end: true, direct: true },
};

/* ---------- estilos ---------- */
const css = `
.vgx{--n:#0b1330;--n2:#1d1a4a;--o:#ef8f4f;--wa:#25d366;position:fixed;right:max(16px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));z-index:90;font:400 15px/1.45 Inter,system-ui,sans-serif;color:#1d1a4a}
.vgx *{box-sizing:border-box}
.vgx-fab{display:flex;align-items:center;gap:10px;margin-left:auto;height:56px;padding:0 20px 0 16px;border:0;border-radius:999px;background:var(--n);color:#fff;font:600 15px Montserrat,Inter,sans-serif;cursor:pointer;box-shadow:0 10px 30px rgba(11,19,48,.35);transition:transform .2s cubic-bezier(.23,1,.32,1)}
.vgx-fab:hover{transform:translateY(-2px)}.vgx-fab:active{transform:scale(.97)}
.vgx-fab i{position:relative;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--o)}
.vgx-fab i:after{content:"";position:absolute;top:-1px;right:-1px;width:9px;height:9px;border-radius:50%;background:var(--wa);border:2px solid var(--n)}
.vgx-fab svg{width:17px;height:17px}
.vgx.open .vgx-fab{display:none}
.vgx-win{display:none;flex-direction:column;width:min(380px,calc(100vw - 32px));height:min(600px,calc(100dvh - 32px));border-radius:22px;overflow:hidden;background:#f8f9fb;box-shadow:0 24px 60px rgba(11,19,48,.35)}
.vgx.open .vgx-win{display:flex;animation:vgxIn .32s cubic-bezier(.22,1,.36,1)}
@keyframes vgxIn{from{opacity:0;transform:translateY(14px) scale(.98)}}
.vgx-top{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;background:var(--n);color:#fff}
.vgx-top img{width:38px;height:38px;border-radius:50%;background:#fff;padding:6px;object-fit:contain}
.vgx-top b{display:block;font:700 16px Montserrat,Inter,sans-serif;letter-spacing:.04em}
.vgx-top small{display:flex;align-items:center;gap:6px;color:#b9c0d8;font-size:12.5px}
.vgx-top small:before{content:"";width:7px;height:7px;border-radius:50%;background:var(--wa)}
.vgx-x{margin-left:auto;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;font-size:20px;line-height:1;cursor:pointer}
.vgx-x:hover{background:rgba(255,255,255,.2)}
.vgx-log{flex:1;overflow-y:auto;padding:16px 14px 8px;display:flex;flex-direction:column;gap:8px;scroll-behavior:smooth}
.vgx-m{max-width:86%;padding:10px 13px;border-radius:16px;animation:vgxM .25s ease-out both;white-space:pre-line}
@keyframes vgxM{from{opacity:0;transform:translateY(6px)}}
.vgx-b{align-self:flex-start;background:#fff;border:1px solid #e3e6ed;border-bottom-left-radius:5px}
.vgx-u{align-self:flex-end;background:var(--n2);color:#fff;border-bottom-right-radius:5px}
.vgx-dots{align-self:flex-start;display:flex;gap:4px;padding:13px 14px;background:#fff;border:1px solid #e3e6ed;border-radius:16px;border-bottom-left-radius:5px}
.vgx-dots span{width:6px;height:6px;border-radius:50%;background:#9aa1b8;animation:vgxD 1s infinite}
.vgx-dots span:nth-child(2){animation-delay:.15s}.vgx-dots span:nth-child(3){animation-delay:.3s}
@keyframes vgxD{50%{opacity:.3;transform:translateY(-3px)}}
.vgx-sum{align-self:stretch;max-width:none;background:#fff;border:1px solid #e3e6ed;border-left:3px solid var(--o)}
.vgx-sum div{display:flex;justify-content:space-between;gap:12px;padding:3px 0;font-size:14px}.vgx-sum span{color:#5b6280}
.vgx-opts{display:flex;flex-wrap:wrap;gap:7px;padding:8px 14px 14px}
.vgx-opts button{padding:9px 14px;border:1.5px solid var(--n2);border-radius:999px;background:#fff;color:var(--n2);font:600 14px Inter,sans-serif;cursor:pointer;transition:background .15s,color .15s}
.vgx-opts button:hover,.vgx-opts button:focus-visible{background:var(--n2);color:#fff;outline:none}
.vgx-opts .vgx-wa{flex:1 1 100%;display:flex;justify-content:center;align-items:center;gap:8px;padding:13px;border:0;background:var(--wa);color:#fff;font-size:15px}
.vgx-opts .vgx-wa svg{width:20px;height:20px;flex:none}
.vgx-opts .vgx-wa:hover,.vgx-opts .vgx-wa:focus-visible{background:#1fb457;color:#fff;outline:2px solid #0b1330;outline-offset:2px}
.vgx-opts .vgx-ghost{border-color:transparent;color:#5b6280;font-weight:500}
.vgx-in{display:flex;gap:8px;padding:8px 14px 14px}
.vgx-in input{flex:1;min-width:0;height:44px;padding:0 14px;border:1.5px solid #cfd4e0;border-radius:999px;font:15px Inter,sans-serif;color:#1d1a4a;background:#fff}
.vgx-in input:focus{outline:none;border-color:var(--n2)}
.vgx-in button{height:44px;padding:0 18px;border:0;border-radius:999px;background:var(--n2);color:#fff;font:600 14px Inter,sans-serif;cursor:pointer}
.vgx-foot{padding:0 14px 10px;text-align:center;font-size:11.5px;color:#8a90a6}
@media(max-width:480px){.vgx.open{right:0;bottom:0}.vgx-win{width:100vw;height:100dvh;border-radius:0}.vgx-fab span{display:none}.vgx-fab{width:58px;padding:0;justify-content:center}}
@media(prefers-reduced-motion:reduce){.vgx *{animation:none!important;transition:none!important}}
`;

const waIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg>';
const chatIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>';

/* ---------- interfaz ---------- */
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
const root = document.createElement('div'); root.className = 'vgx';
root.innerHTML = `
  <div class="vgx-win" role="dialog" aria-label="Chat de cotización Vigilux">
    <div class="vgx-top"><img src="img/logo-v-navy.png" alt=""><div><b>${TXT.titulo}</b><small>${TXT.sub}</small></div>
      <button class="vgx-x" aria-label="Cerrar chat">×</button></div>
    <div class="vgx-log" aria-live="polite"></div>
    <div class="vgx-act"></div>
    <div class="vgx-foot">Atendemos Toluca, Metepec, Zinacantepec y Almoloya</div>
  </div>
  <button class="vgx-fab" aria-label="Abrir chat de cotización"><i>${chatIcon}</i><span>Cotiza aquí</span></button>`;
document.body.appendChild(root);

const log = root.querySelector('.vgx-log'), act = root.querySelector('.vgx-act');
const fab = root.querySelector('.vgx-fab'), x = root.querySelector('.vgx-x');
let data = {}, tipo = '', started = false, busy = false;
const wait = ms => new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms));
const down = () => { log.scrollTop = log.scrollHeight; };
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function bubble(text, who) { const m = document.createElement('div'); m.className = 'vgx-m vgx-' + who; m.textContent = text; log.appendChild(m); down(); return m; }

async function botSay(lines) {
  for (const t of lines) {
    const d = document.createElement('div'); d.className = 'vgx-dots'; d.innerHTML = '<span></span><span></span><span></span>';
    log.appendChild(d); down();
    await wait(Math.min(1200, 380 + t.length * 9));
    d.remove(); bubble(t, 'b');
  }
}

function message() {
  const l = ['Hola Vigilux, quiero una cotización.'];
  if (tipo) l.push('Tipo: ' + tipo);
  for (const [k, v] of Object.entries(data)) l.push(k + ': ' + v);
  return l.join('\n');
}
const openWA = text => window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');

function summary() {
  const s = document.createElement('div'); s.className = 'vgx-m vgx-sum';
  s.innerHTML = (tipo ? `<div><span>Tipo</span><b>${esc(tipo)}</b></div>` : '') +
    Object.entries(data).map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('');
  log.appendChild(s); down();
}

async function go(id) {
  const step = FLOW[id]; if (!step) return;
  busy = true; act.innerHTML = '';
  if (id === 'inicio') { data = {}; tipo = ''; }
  if (step.tipo) tipo = step.tipo;
  await botSay(step.say);
  busy = false;

  if (step.end) {
    if (step.direct) {
      act.innerHTML = `<div class="vgx-opts"><button class="vgx-wa">${waIcon} Abrir WhatsApp</button><button class="vgx-ghost">${TXT.reiniciar}</button></div>`;
      act.querySelector('.vgx-wa').onclick = () => openWA('Hola Vigilux, me gustaría información.');
    } else {
      summary();
      act.innerHTML = `<div class="vgx-opts"><button class="vgx-wa">${waIcon} ${TXT.enviar}</button><button class="vgx-ghost">${TXT.reiniciar}</button></div>`;
      act.querySelector('.vgx-wa').onclick = () => openWA(message());
    }
    act.querySelector('.vgx-ghost').onclick = () => { log.innerHTML = ''; go('inicio'); };
    act.querySelector('.vgx-wa').focus({preventScroll:true}); down();
    return;
  }

  if (step.input) {
    act.innerHTML = `<form class="vgx-in"><input name="n" maxlength="60" autocomplete="name" placeholder="${TXT.nombrePh}" required><button>Listo</button></form>`;
    const f = act.querySelector('form'), inp = f.querySelector('input');
    f.onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (!v) return; bubble(v, 'u'); data['Nombre'] = v; go(step.input); };
    inp.focus(); return;
  }

  const box = document.createElement('div'); box.className = 'vgx-opts';
  step.opts.forEach(([label, next]) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.onclick = () => {
      if (busy) return;
      bubble(label, 'u');
      if (step.key) data[step.key] = label.replace(/^[^\p{L}\d]+/u, '').trim();
      go(next);
    };
    box.appendChild(b);
  });
  act.appendChild(box);
}

function open() { root.classList.add('open'); if (!started) { started = true; go('inicio'); } else down(); }
function close() { root.classList.remove('open'); fab.focus(); }
fab.onclick = open; x.onclick = close;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('open')) close(); });
window.VigiluxChat = { open };
})();
