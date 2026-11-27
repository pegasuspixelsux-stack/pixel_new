// Screens shared by the Merkado B2B scenes. A scene places a device and names its screen:
//   <div class="phone" data-screen="catalog"></div>   (ordering views: phones)
//   <div class="window" data-screen="inbox"></div>    (dashboard views: desktop windows)
// and this script fills it in. All names, prices and orders are fictional sample data.

const searchIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';

const status = '<span class="notch"></span><div class="status"><span>6:42</span><span>●●● 5G</span></div>';

const brandRow = (right = '<span class="chip new">Pedido de hoy</span>') =>
  `<div class="brandrow"><span class="brand"><span class="mark">M</span>Del Sur</span>${right}</div>`;

const account = (name = "Bistró Manantiales", list = "Lista B · Horeca", initials = "BM") =>
  `<div class="acct"><span class="av">${initials}</span><div><b>${name}</b><span>${list}</span></div><span class="due"><span>Entrega</span><b>vie 7:00</b></span></div>`;

const step = (qty) => `<div class="step"><i>−</i><em class="num">${qty}</em><i class="plus">+</i></div>`;

const product = ({ e, bg, name, fmt, price, unit, qty, add }) => `
  <div class="row">
    <span class="thumb" style="background:${bg}">${e}</span>
    <div class="t"><b>${name}</b><span>${fmt}</span><div class="p num">${price} <em>/ ${unit}</em></div></div>
    ${add ? '<span class="btn ghost add">Agregar</span>' : step(qty)}
  </div>`;

const products = [
  { e: "🥩", bg: "#fde7e7", name: "Bife de chorizo", fmt: "Caja 10 kg", price: "$ 520", unit: "kg", qty: "10 kg" },
  { e: "🧀", bg: "#fef6d8", name: "Muzzarella", fmt: "Horma 3 kg", price: "$ 310", unit: "kg", qty: "6 kg" },
  { e: "🍅", bg: "#ffe8e1", name: "Tomate perita", fmt: "Cajón 18 kg", price: "$ 1.150", unit: "cajón", qty: "2" },
  { e: "🌻", bg: "#fdf6d6", name: "Aceite de girasol", fmt: "Bidón 5 L", price: "$ 640", unit: "bidón", qty: "0", add: true },
  { e: "🥚", bg: "#fbf1e4", name: "Huevos colorados", fmt: "Maple 30 u.", price: "$ 285", unit: "maple", qty: "4" },
];

const phones = {
  // Catalog: account header, search, category filter, products with price and quantity, order bar.
  catalog: () => `${status}
    <div class="app-head">${brandRow()}${account()}
      <div class="search">${searchIcon}Buscar producto o código</div></div>
    <div class="cats"><span class="cat on">Todo</span><span class="cat">Carnes</span><span class="cat">Lácteos</span><span class="cat">Verdulería</span><span class="cat">Almacén</span></div>
    <div class="list">${products.slice(0, 5).map(product).join("")}</div>
    <div class="bar"><div class="sum"><span class="muted">Pedido de hoy · 4 ítems</span><b class="num">$ 10.500</b></div>
      <span class="btn primary">Ver pedido →</span></div>`,

  // Usual order: last order saved, repeat in one tap, adjust what changes.
  usual: () => `${status}
    <div class="app-head">${brandRow('<span class="chip ok">★ Favoritos</span>')}</div>
    <div class="title"><h2>Pedido habitual</h2><p>Último pedido: mié 26/11 · 4 ítems</p></div>
    <div style="padding:0 10px 8px"><span class="btn dark" style="width:100%;font-size:8.5px;padding:8px">↻ Repetir pedido habitual</span></div>
    <div class="list">
      ${product({ ...products[0], qty: "10 kg" })}
      ${product({ ...products[2], qty: "3" })}
      ${product({ ...products[4], qty: "4" })}
      ${product({ e: "🥖", bg: "#f6ecdf", name: "Pan de campo", fmt: "Bandeja 12 u.", price: "$ 540", unit: "bandeja", qty: "2" })}
    </div>
    <div class="bar"><div class="sum"><span class="muted">Entrega: mañana 7:00</span><b class="num">$ 10.870</b></div>
      <span class="btn primary">Enviar pedido</span></div>`,

  // Summary before sending: lines, delivery, note, submit as a request pending confirmation.
  summary: () => `${status}
    <div class="app-head">${brandRow('<span class="muted" style="font-size:7px">‹ Catálogo</span>')}</div>
    <div class="title"><h2>Resumen del pedido</h2><p>Bistró Manantiales · Lista B · Horeca</p></div>
    <div class="list" style="gap:0">
      ${[["Bife de chorizo", "10 kg × $ 520", "$ 5.200"], ["Muzzarella", "6 kg × $ 310", "$ 1.860"], ["Tomate perita", "2 cajones × $ 1.150", "$ 2.300"], ["Huevos colorados", "4 maples × $ 285", "$ 1.140"], ["Pan de campo", "2 bandejas × $ 540", "$ 1.080"]]
        .map(([n, q, t]) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:4px 2px;border-bottom:1px solid var(--line)"><div><b style="font-size:8px;display:block">${n}</b><span class="num muted" style="font-size:6.5px;display:block;margin-top:1px">${q}</span></div><b class="num" style="font-size:8px">${t}</b></div>`).join("")}
    </div>
    <div style="padding:8px 10px;display:flex;flex-direction:column;gap:5px;font-size:7px">
      <div style="display:flex;justify-content:space-between"><span class="muted">Entrega</span><b>Vie 28/11 · 7:00–9:00</b></div>
      <div style="display:flex;justify-content:space-between"><span class="muted">Nota</span><span>Dejar en cámara de frío</span></div>
    </div>
    <div class="bar"><div class="sum"><span class="muted">Total estimado · 5 ítems</span><b class="num">$ 11.580</b></div>
      <span class="btn primary">Enviar solicitud de pedido</span>
      <span class="note">La distribuidora confirma stock antes de facturar.</span></div>`,
  // After sending: the request is received and waits for the distributor to confirm stock.
  sent: () => `${status}
    <div class="app-head">${brandRow('<span class="muted" style="font-size:7px">Mis pedidos</span>')}</div>
    <div style="padding:6px 12px 10px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:5px">
      <span style="width:34px;height:34px;border-radius:50%;background:var(--cyan);display:grid;place-items:center;font-size:16px;font-weight:800">✓</span>
      <h2 style="font-size:13px;font-weight:700;letter-spacing:-.01em">Solicitud enviada</h2>
      <p class="muted" style="font-size:7px;line-height:1.4">Pedido #1132 · Bistró Manantiales<br>Le avisamos cuando la distribuidora confirme el stock.</p>
    </div>
    <div style="margin:0 10px;border:1px solid var(--line);border-radius:10px;padding:8px 9px;display:flex;flex-direction:column;gap:8px;font-size:7.5px;line-height:1.3">
      ${[["done", "Solicitud recibida", "jue 06:41"], ["now", "Revisión de stock en depósito", "en curso"], ["next", "Confirmación y remito", "antes de las 9:00"], ["next", "Entrega", "vie 28/11 · 7:00–9:00"]]
        .map(([st, t, d]) => `<div style="display:flex;gap:7px;align-items:flex-start">
          <span style="width:11px;height:11px;border-radius:50%;flex:none;margin-top:1px;display:grid;place-items:center;font-size:7px;font-weight:800;${
            st === "done" ? "background:var(--ink);color:var(--cyan)" : st === "now" ? "border:2px solid var(--teal);background:#effdfd" : "border:1.5px solid var(--line)"}">${st === "done" ? "✓" : ""}</span>
          <div><b style="display:block;${st === "next" ? "color:var(--muted);font-weight:600" : ""}">${t}</b><span class="muted" style="font-size:6.5px">${d}</span></div>
        </div>`).join("")}
    </div>
    <div style="margin:8px 10px 0;display:flex;justify-content:space-between;align-items:baseline;font-size:7.5px"><span class="muted">Total estimado · 5 ítems</span><b class="num" style="font-size:11px">$ 11.580</b></div>
    <div class="bar"><span class="btn ghost">Ver mis pedidos</span>
      <span class="note">El importe final se ajusta a lo confirmado por la distribuidora.</span></div>`,
};

const chrome = (url) => `<div class="chrome"><i></i><i></i><i></i><span class="url">${url}</span></div>`;

const side = (on) => {
  const items = [["Pedidos", '<span class="count">9</span>'], ["Clientes", ""], ["Catálogo", ""], ["Listas de precios", ""], ["Usuarios y roles", ""], ["Reportes", ""]];
  return `<aside class="side"><span class="brand"><span class="mark">M</span>Merkado B2B</span>
    <span class="sub">Del Sur Mayorista</span>
    ${items.map(([n, extra]) => `<div class="nav${n === on ? " on" : ""}"><span>${n}</span>${extra}</div>`).join("")}</aside>`;
};

const stateChip = { p: '<span class="chip new">Pendiente</span>', c: '<span class="chip ok">Confirmado</span>', a: '<span class="chip adj">Ajustado</span>' };

// Order #1131, shared by the validation and confirmation screens. asked = what the client ordered, kg = what was confirmed.
const order = [
  { name: "Bife de chorizo", fmt: "Caja 10 kg", asked: 20, kg: 20, price: 495 },
  { name: "Vacío", fmt: "Caja 12 kg", asked: 50, kg: 30, price: 410 },
  { name: "Entraña", fmt: "Caja 6 kg", asked: 12, kg: 12, price: 470 },
  { name: "Chorizo parrillero", fmt: "Caja 6 kg", asked: 6, kg: 6, price: 265 },
  { name: "Molleja", fmt: "Caja 5 kg", asked: 5, kg: 5, price: 380 },
  { name: "Morcilla", fmt: "Caja 4 kg", asked: 4, kg: 4, price: 192 },
  { name: "Provoleta", fmt: "Caja 2 kg", asked: 4, kg: 4, price: 345 },
];
const money = (n) => "$ " + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const orderTotal = order.reduce((sum, l) => sum + l.kg * l.price, 0);

const desktops = {
  // Order inbox: today's requests, structured, ready to validate.
  inbox: () => `${chrome("pedidos.delsurmayorista.uy/panel")}
    <div class="screen">${side("Pedidos")}
      <section class="main">
        <div class="head"><div><h1>Pedidos de hoy</h1><p>Jueves 27/11 · reparto de mañana</p></div><span class="btn primary">Validar pendientes (9)</span></div>
        <div class="kpis">
          <div class="kpi"><span>Recibidos</span><strong class="num">42</strong><small>+6 desde las 22:00</small></div>
          <div class="kpi"><span>Pendientes de confirmar</span><strong class="num">9</strong></div>
          <div class="kpi"><span>Total del día</span><strong class="num">$ 612.380</strong></div>
        </div>
        <div class="card"><table>
          <thead><tr><th>N.º</th><th>Cliente</th><th>Recibido</th><th>Estado</th><th class="r">Total</th></tr></thead>
          <tbody>
            ${[["1132", "Bistró Manantiales", "06:41", "p", "$ 11.580"], ["1131", "Parrilla La Barra", "06:12", "p", "$ 33.478"], ["1130", "Almacén San Carlos", "23:48", "a", "$ 8.215"], ["1129", "Hotel Punta Ballena", "22:30", "c", "$ 41.300"], ["1128", "Cantina del Puerto", "21:05", "c", "$ 15.960"]]
              .map(([n, c, h, s, t], i) => `<tr${i === 0 ? ' class="hl"' : ""}><td class="num">#${n}</td><td><b>${c}</b></td><td class="num muted">${h}</td><td>${stateChip[s]}</td><td class="r num"><b>${t}</b></td></tr>`).join("")}
          </tbody></table></div>
      </section></div>`,

  // Price lists per client tier, editable, updated instantly in every catalog.
  prices: () => `${chrome("pedidos.delsurmayorista.uy/precios")}
    <div class="screen">${side("Listas de precios")}
      <section class="main">
        <div class="head"><div><h1>Listas de precios</h1><p>Los cambios llegan al catálogo de cada cliente al instante.</p></div><span class="btn dark">Ajustar % por rubro</span></div>
        <div class="tabs"><span class="tab">Todos</span><span class="tab on">Carnes</span><span class="tab">Lácteos</span><span class="tab">Verdulería</span><span class="tab">Almacén</span></div>
        <div class="card"><table>
          <thead><tr><th>Producto</th><th>Formato</th><th class="r">Lista A · Premium</th><th class="r">Lista B · Horeca</th><th class="r">Lista C · Comercio</th></tr></thead>
          <tbody>
            <tr><td><b>Bife de chorizo</b></td><td class="muted">Caja 10 kg</td><td class="r num">$ 495 /kg</td><td class="r num"><span class="edit">$ 520</span> /kg</td><td class="r num">$ 548 /kg</td></tr>
            <tr><td><b>Vacío</b></td><td class="muted">Caja 12 kg</td><td class="r num">$ 410 /kg</td><td class="r num">$ 432 /kg</td><td class="r num">$ 455 /kg</td></tr>
            <tr><td><b>Pechuga de pollo</b></td><td class="muted">Caja 10 kg</td><td class="r num">$ 238 /kg</td><td class="r num">$ 249 /kg</td><td class="r num">$ 262 /kg</td></tr>
            <tr><td><b>Carne picada</b></td><td class="muted">Bolsa 5 kg</td><td class="r num">$ 298 /kg</td><td class="r num">$ 312 /kg</td><td class="r num">$ 329 /kg</td></tr>
            <tr><td><b>Chorizo parrillero</b></td><td class="muted">Caja 6 kg</td><td class="r num">$ 265 /kg</td><td class="r num">$ 278 /kg</td><td class="r num">$ 293 /kg</td></tr>
            <tr><td><b>Matambre</b></td><td class="muted">Caja 8 kg</td><td class="r num">$ 452 /kg</td><td class="r num">$ 474 /kg</td><td class="r num">$ 499 /kg</td></tr>
            <tr><td><b>Asado de tira</b></td><td class="muted">Caja 10 kg</td><td class="r num">$ 356 /kg</td><td class="r num">$ 374 /kg</td><td class="r num">$ 393 /kg</td></tr>
            <tr><td><b>Nalga para milanesa</b></td><td class="muted">Caja 8 kg</td><td class="r num">$ 418 /kg</td><td class="r num">$ 439 /kg</td><td class="r num">$ 461 /kg</td></tr>
          </tbody></table></div>
        <p class="muted" style="font-size:6.5px"><span class="up">✓ Bife de chorizo · Lista B guardado</span> · hoy 07:58 · 3 listas · 128 productos</p>
      </section></div>`,

  // Validation of one request: requested vs. confirmed, one line adjusted to what is in the warehouse.
  validate: () => `${chrome("pedidos.delsurmayorista.uy/pedidos/1131")}
    <div class="screen">${side("Pedidos")}
      <section class="main">
        <div class="head"><div><h1>Pedido #1131 · Parrilla La Barra</h1><p>Lista A · Premium · recibido 06:12 desde la app · entrega vie 28/11</p></div>${stateChip.p}</div>
        <div class="card"><table>
          <thead><tr><th>Producto</th><th>Formato</th><th class="r">Pedido</th><th class="r">Confirmado</th><th class="r">Precio</th><th class="r">Subtotal</th></tr></thead>
          <tbody>
            ${order.map((l) => `<tr${l.asked !== l.kg ? ' class="hl"' : ""}><td><b>${l.name}</b></td><td class="muted">${l.fmt}</td>
              <td class="r num"${l.asked !== l.kg ? ' style="text-decoration:line-through;color:#9a97a6"' : ""}>${l.asked} kg</td>
              <td class="r num">${l.asked !== l.kg ? `<span class="edit">${l.kg} kg</span>` : `${l.kg} kg`}</td>
              <td class="r num">${money(l.price)}</td><td class="r num">${money(l.kg * l.price)}</td></tr>`).join("")}
          </tbody></table></div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
          <span class="chip adj">Vacío ajustado 50 → 30 kg · el cliente será notificado</span>
          <div style="display:flex;align-items:center;gap:8px"><span style="font-size:7.5px" class="muted">Total confirmado</span><b class="num" style="font-size:13px">${money(orderTotal)}</b>
          <span class="btn primary" style="font-size:7.5px;padding:6px 11px">Confirmar stock</span></div>
        </div>
      </section></div>`,

  // Confirmed: client notified, data sent to invoicing, assigned to a delivery route.
  confirm: () => `${chrome("pedidos.delsurmayorista.uy/pedidos/1131")}
    <div class="screen">${side("Pedidos")}
      <section class="main">
        <div class="head"><div><h1>Pedido #1131 · Parrilla La Barra</h1><p>Confirmado hoy 07:20 por Ana (depósito)</p></div>${stateChip.c}</div>
        <div class="kpis">
          <div class="kpi"><span>Cliente</span><strong style="font-size:9.5px">✓ Notificado</strong><small>07:20</small></div>
          <div class="kpi"><span>Facturación</span><strong style="font-size:9.5px">✓ Enviado</strong><small>Remito R-08812</small></div>
          <div class="kpi"><span>Reparto</span><strong style="font-size:9.5px">Ruta 3 · Este</strong><small>vie 6:30</small></div>
        </div>
        <div class="card"><table>
          <thead><tr><th>Producto</th><th class="r">Cantidad</th><th class="r">Precio</th><th class="r">Subtotal</th></tr></thead>
          <tbody>
            ${order.map((l) => `<tr><td><b>${l.name}</b>${l.asked !== l.kg ? ' <span class="chip adj">Ajustado</span>' : ""}</td><td class="r num">${l.kg} kg</td><td class="r num">${money(l.price)}</td><td class="r num">${money(l.kg * l.price)}</td></tr>`).join("")}
          </tbody></table></div>
        <div style="display:flex;justify-content:flex-end;align-items:baseline;gap:8px"><span class="muted" style="font-size:7.5px">Total a facturar</span><b class="num" style="font-size:13px">${money(orderTotal)}</b></div>
      </section></div>`,
};


// Example storefronts (examples section): one catalog per line of business, each with its own color and logo.
// Fictional businesses and prices.
const stores = {
  // Nostos (coastal rentals): a rental agency in Punta del Este, one in Canelones, and an individual owner in Rocha.
  rentPde: {
    name: "Brisa Alquileres", tag: "Punta del Este", color: "#0f8a96", soft: "#d8f1f3", logo: "🏖️", screen: undefined,
    search: "Zona, fechas, huéspedes…",
    hero: { kicker: "Temporada · Punta del Este", title: "Casa de verano frente al mar", deal: "US$ 320/noche", sub: "8 huéspedes · mín. 7 noches" },
    photo: "coast-hero-casa",
    words: { cta: "Consultar fechas", list: "Disponibles", cart: "♡", add: "→" },
    products: [["prop-casa-piscina", "Casa con piscina", "Pinares · 8 huésp.", "US$ 280/n"], ["prop-villa", "Casa en La Barra", "6 huésp. · 3 dorm.", "US$ 240/n"], ["coast-living", "Apartamento Brava", "4 huésp. · 2 dorm.", "US$ 150/n"], ["coast-dormitorio", "Loft Península", "2 huésp. · 1 dorm.", "US$ 95/n"]],
  },
  rentCanelones: {
    name: "Costa Atlántida", tag: "Canelones", color: "#2c5d7c", soft: "#dce8f0", logo: "🌊", screen: "sand",
    search: "Balneario, fechas, huéspedes…",
    hero: { kicker: "Escapada de temporada", title: "Apartamento con vista al mar", deal: "US$ 110/noche", sub: "Atlántida · 4 huéspedes" },
    photo: "coast-hero-apto",
    words: { cta: "Consultar fechas", list: "Disponibles", cart: "♡", add: "→" },
    products: [["coast-balcon", "Apto. Parque del Plata", "4 huésp. · balcón", "US$ 90/n"], ["coast-dormitorio-2", "Apto. La Floresta", "2 huésp. · 1 dorm.", "US$ 70/n"], ["coast-living", "Apto. Atlántida", "5 huésp. · 2 dorm.", "US$ 120/n"], ["coast-playa", "Casa en Las Toscas", "6 huésp. · a la playa", "US$ 140/n"]],
  },
  rentRocha: {
    name: "Cabaña Mar de Fondo", tag: "Rocha · propietario", color: "#d0643f", soft: "#fbe4da", logo: "🌾", screen: undefined,
    search: "Fechas y huéspedes…",
    hero: { kicker: "Propietario · La Pedrera", title: "Cabaña entre dunas", deal: "US$ 85/noche", sub: "4 huéspedes · a 200 m del mar" },
    photo: "coast-hero-cabana",
    words: { cta: "Consultar fechas", list: "Disponibles", cart: "♡", add: "→" },
    products: [["coast-dunas", "El entorno", "Dunas y playa", "a 200 m"], ["coast-dormitorio", "Dormitorio", "Cama doble", "2 huésp."], ["coast-casitas", "La cabaña", "Madera · deck", "4 huésp."], ["coast-playa", "Playa La Pedrera", "Temporada", "ene–mar"]],
  },
  // Oikos (real estate): fictional agencies in Punta del Este, prices in US dollars.
  propApto: {
    name: "Mansa Propiedades", tag: "Apartamentos", color: "#b08a3e", soft: "#f4ead3", logo: "🌊", screen: "charcoal",
    search: "Zona, dormitorios, precio…",
    hero: { kicker: "Vista al mar", title: "Apartamento 3 dorm.", deal: "US$ 385.000", sub: "Playa Mansa · 120 m²" },
    photo: "prop-hero-apto",
    words: { cta: "Consultar", list: "Propiedades destacadas", cart: "♡", add: "→" },
    products: [["prop-living", "Apartamento 2 dorm.", "Península · 85 m²", "US$ 245.000"], ["prop-edificio", "Monoambiente", "Aidy Grill · 42 m²", "US$ 118.000"], ["prop-living-moderno", "Penthouse 4 dorm.", "Brava · 210 m²", "US$ 690.000"], ["prop-estar", "Apartamento 1 dorm.", "Roosevelt · 55 m²", "US$ 139.000"]],
  },
  propCasa: {
    name: "Lomas Inmobiliaria", tag: "Casas", color: "#2f5d50", soft: "#dfeae6", logo: "🏡", screen: undefined,
    search: "Barrio, dormitorios, precio…",
    hero: { kicker: "Venta", title: "Residencia con piscina", deal: "US$ 890.000", sub: "Pinares · 4 dorm. · 380 m²" },
    photo: "prop-hero-casa",
    words: { cta: "Consultar", list: "Propiedades destacadas", cart: "♡", add: "→" },
    products: [["prop-casa-piscina", "Casa 4 dorm.", "Lugano · 320 m²", "US$ 980.000"], ["prop-casa-arbol", "Casa 3 dorm.", "Beverly Hills · 240 m²", "US$ 640.000"], ["prop-casa-noche", "Casa de diseño", "Punta Ballena · 280 m²", "US$ 890.000"], ["prop-casa-ladrillo", "Casa 3 dorm.", "Cantegril · 190 m²", "US$ 425.000"]],
  },
  propDesarrollo: {
    name: "Faro Desarrollos", tag: "Desarrollos", color: "#b08a3e", soft: "#f4ead3", logo: "🏗️", screen: "stone",
    search: "Proyecto, zona, entrega…",
    hero: { kicker: "En pozo · desde", title: "Torre Faro", deal: "US$ 169.000", sub: "Entrega 2028 · financiación" },
    photo: "prop-hero-desarrollo",
    words: { cta: "Consultar", list: "Propiedades destacadas", cart: "♡", add: "→" },
    products: [["prop-edificio", "Torre Faro", "Desde · 1 a 3 dorm.", "US$ 169.000"], ["prop-villa", "Villas del Este", "Desde · casas 2027", "US$ 420.000"], ["prop-apto-piscina", "Altos de Brava", "Desde · amenities", "US$ 210.000"], ["prop-living-moderno", "Bahía Lofts", "Desde · lofts 2027", "US$ 135.000"]],
  },
  // Dealio (car dealers): fictional dealers, prices in US dollars. Words differ from food stores (t.words).
  autosSuv: {
    name: "Andes Autos", tag: "SUV y camionetas", color: "#ff7a1a", soft: "#ffe9d6", logo: "🚙", screen: "black",
    search: "Buscar marca, modelo, año…",
    hero: { kicker: "Unidad destacada", title: "SUV 4x4 2022", deal: "US$ 34.900", sub: "Financiación en 36 cuotas" },
    photo: "car-hero-suv",
    words: { cta: "Consultar", list: "Unidades destacadas", cart: "♡", add: "→" },
    products: [["car-suv", "SUV automática", "2021 · 48.000 km", "US$ 31.500"], ["car-crossover", "Crossover 1.6", "2020 · 62.000 km", "US$ 21.900"], ["car-pickup", "Pick-up doble cabina", "2019 · 85.000 km", "US$ 29.800"], ["car-sedan", "Sedán full", "2022 · 31.000 km", "US$ 24.500"]],
  },
  autosSedan: {
    name: "Punta Motors", tag: "Sedanes y compactos", color: "#1f6fff", soft: "#dce8ff", logo: "🚗", screen: undefined,
    search: "Buscar marca, modelo, año…",
    hero: { kicker: "Oportunidad", title: "Sedán automático 2021", deal: "US$ 22.400", sub: "Recibimos su usado" },
    photo: "car-hero-sedan",
    words: { cta: "Consultar", list: "Unidades destacadas", cart: "♡", add: "→" },
    products: [["car-sedan", "Sedán full", "2022 · 31.000 km", "US$ 24.500"], ["car-hatch", "Compacto 5 puertas", "2021 · 40.000 km", "US$ 18.900"], ["car-crossover", "Crossover 1.6", "2020 · 62.000 km", "US$ 21.900"], ["car-suv", "SUV automática", "2021 · 48.000 km", "US$ 31.500"]],
  },
  autosPickup: {
    name: "Campo Utilitarios", tag: "Pick-ups y utilitarios", color: "#ff7a1a", soft: "#ffe9d6", logo: "🚚", screen: "lightBlue",
    search: "Buscar pick-ups, furgones…",
    hero: { kicker: "Lista para trabajar", title: "Pick-up 4x4 diésel", deal: "US$ 29.800", sub: "Entrega inmediata" },
    photo: "car-hero-pickup",
    words: { cta: "Consultar", list: "Unidades destacadas", cart: "♡", add: "→" },
    products: [["car-van", "Furgón de carga", "2020 · 70.000 km", "US$ 19.900"], ["car-suv-white", "SUV 7 asientos", "2021 · 55.000 km", "US$ 36.500"], ["car-hatch", "Compacto 5 puertas", "2021 · 40.000 km", "US$ 18.900"], ["car-sedan-beige", "Sedán familiar", "2018 · 98.000 km", "US$ 13.900"]],
  },
  // Merkado (restaurants): fictional places, prices in Uruguayan pesos.
  burger: {
    name: "La Brasa Burgers", tag: "Hamburguesas", color: "#e8871e", soft: "#fdebd6", logo: "🍔", screen: undefined,
    search: "Buscar hamburguesas, combos…",
    hero: { kicker: "Combo del día", title: "Doble cheddar + papas", deal: "$ 490", sub: "hasta las 23:00" },
    photo: "hero-burger",
    products: [["burger-doble", "Doble cheddar", "Con pickles", "$ 390"], ["burger-pollo", "Crispy chicken", "Con lechuga", "$ 360"], ["papas", "Papas fritas", "Porción grande", "$ 180"], ["aros", "Aros de cebolla", "8 unidades", "$ 190"]],
  },
  pizza: {
    name: "Lo de Nino", tag: "Pizzería", color: "#d32f2f", soft: "#fde3e3", logo: "🍕", screen: "darkRed",
    search: "Buscar pizzas, fainá…",
    hero: { kicker: "Promo martes", title: "Muzzarella grande", deal: "2x1", sub: "retiro o delivery" },
    photo: "hero-pizza",
    products: [["muzzarella", "Muzzarella", "Grande · 8 porciones", "$ 520"], ["pepperoni", "Pepperoni", "Grande", "$ 610"], ["fugazzeta", "Fugazzeta", "Grande", "$ 590"], ["calzone", "Calzone", "Jamón y queso", "$ 450"]],
  },
  pastas: {
    name: "Pastas La Nonna", tag: "Pastas frescas", color: "#b07d1c", soft: "#f6ead0", logo: "🍝", screen: "cream",
    search: "Buscar pastas, salsas…",
    hero: { kicker: "Hecho hoy", title: "Ravioles caseros", deal: "20% OFF", sub: "por kilo, retiro o delivery" },
    photo: "hero-pastas",
    products: [["ravioles", "Ravioles de ricota", "Por kilo", "$ 690"], ["noquis", "Ñoquis", "Por kilo", "$ 480"], ["tallarines", "Tallarines", "Con salsa", "$ 420"], ["lasagna", "Lasagna", "Porción", "$ 390"]],
  },
  carnes: {
    name: "El Corral", tag: "Mercado de carnes", color: "#d6363a", soft: "#fde8e8", logo: "🐂",
    search: "Buscar cortes, embutidos…",
    hero: { kicker: "Oferta de la semana", title: "Asado de tira", deal: "15% OFF", sub: "por caja de 10 kg" },
    photo: "hero-carnes",
    products: [["bife", "Bife de chorizo", "Caja 10 kg", "$ 520/kg"], ["vacio", "Asado de tira", "Caja 12 kg", "$ 432/kg"], ["chorizo", "Chorizo parrillero", "Caja 6 kg", "$ 278/kg"], ["pollo", "Pollo entero", "Caja 15 kg", "$ 189/kg"]],
  },
  huerta: {
    name: "La Huerta", tag: "Frutas y verduras", color: "#2f9e4f", screen: "darkGreen", soft: "#e3f6e8", logo: "🌿",
    search: "Buscar frutas, verduras…",
    hero: { kicker: "Cosecha de hoy", title: "Tomate perita", deal: "2x1", sub: "en cajones de 18 kg" },
    photo: "hero-huerta",
    products: [["lechuga", "Lechuga", "Jaula 12 u.", "$ 38/u."], ["zanahoria", "Zanahoria", "Bolsa 20 kg", "$ 640"], ["limon", "Limón", "Cajón 18 kg", "$ 1.050"], ["banana", "Banana", "Caja 20 kg", "$ 1.380"]],
  },
  agua: {
    name: "Aguas del Este", tag: "Bebidas", color: "#2b9bd6", screen: "lightBlue", soft: "#e2f3fc", logo: "💧",
    search: "Buscar bidones, packs…",
    hero: { kicker: "Reparto semanal", title: "Bidón 20 L", deal: "Envío gratis", sub: "desde 6 bidones" },
    photo: "hero-agua",
    products: [["bidon-20l", "Bidón 20 L", "Retornable", "$ 190"], ["bidon-5l", "Bidón 5 L", "Pack 4 u.", "$ 320"], ["con-gas", "Agua con gas", "Pack 6 × 1,5 L", "$ 310"], ["hielo", "Hielo en cubos", "Bolsa 5 kg", "$ 150"]],
  },
};

// Storefront layout rhythm: 6px side padding and 6px between every block (top bar, search, banner, list header, grid).
const storefront = (key) => {
  const t = stores[key];
  if (!t) throw new Error(`Unknown store: ${key}`);
  // Screen palette per store (t.screen): white by default, dark green, or light blue.
  const screens = {
    darkGreen: { bg: "#0f2a1b", text: "#f2fbf5", muted: "#9cc3ab", tile: "#15361f", line: "#24503a", soft: "#1d4430", accent: "#5fd38a" },
    lightBlue: { bg: "#c6e6f8", text: "var(--ink)", muted: "#45677f", tile: "#ffffff", line: "#a6d3ee", soft: "#d7eefb", accent: "#11679a" },
    darkRed: { bg: "#2a0a10", text: "#fdf2f3", muted: "#d3a5ad", tile: "#3a1118", line: "#5a1e29", soft: "#4a1720", accent: "#ff8a8a" },
    black: { bg: "#0b0d12", text: "#f4f6fa", muted: "#9aa3b2", tile: "#151922", line: "#252b38", soft: "#1d2330", accent: "#ff9a4d" },
    charcoal: { bg: "#17171a", text: "#f5f2ec", muted: "#a8a196", tile: "#222226", line: "#34343a", soft: "#2a2a2f", accent: "#e6c88a" },
    stone: { bg: "#f1ede6", text: "var(--ink)", muted: "#766f63", tile: "#ffffff", line: "#e0d9cc", soft: "#e8e1d4", accent: "#8a6a2a" },
    sand: { bg: "#f6efe3", text: "var(--ink)", muted: "#6e6656", tile: "#ffffff", line: "#e6dccb", soft: "#ece3d3", accent: "#2c5d7c" },
    cream: { bg: "#fbf4e6", text: "var(--ink)", muted: "#7a6a52", tile: "#ffffff", line: "#eadcc0", soft: "#f3e7cc", accent: "#9a6410" },
  };
  const w = { cta: "Agregar al pedido", list: "Más pedidos", cart: "🛒", add: "+", ...t.words };
  const ui = screens[t.screen] ?? { bg: "#ffffff", text: "var(--ink)", muted: "var(--muted)", tile: "#ffffff", line: "var(--line)", soft: t.soft, accent: t.color };
  const cart = `<span style="position:relative;width:24px;height:24px;border-radius:5px;background:${ui.soft};display:grid;place-items:center;font-size:11px">${w.cart}<b style="position:absolute;top:-4px;right:-4px;min-width:12px;height:12px;border-radius:6px;background:${t.color};color:#fff;font-size:7px;display:grid;place-items:center;padding:0 2px">3</b></span>`;
  return `<div style="position:absolute;inset:0;background:${ui.bg};color:${ui.text};display:flex;flex-direction:column">${status}
    <div style="padding:2px 6px 6px;display:flex;align-items:center;justify-content:space-between">
      <span style="display:flex;align-items:center;gap:6px">
        <span style="width:24px;height:24px;border-radius:5px;background:${t.color};display:grid;place-items:center;font-size:13px">${t.logo}</span>
        <b style="font-size:10.5px;color:${ui.accent}">${t.name}</b>
      </span>${cart}
    </div>
    <div style="padding:0 6px 6px"><div class="search" style="border-radius:6px;border-color:${ui.line};background:${ui.tile};color:${ui.muted}">${searchIcon}${t.search}</div></div>
    <div style="margin:0 6px;aspect-ratio:1;border-radius:8px;background:linear-gradient(165deg, ${t.color} 0%, ${t.color}e6 30%, ${t.color}55 58%, transparent 80%), url(photos/${t.photo}.webp) center/cover;color:#fff;position:relative;overflow:hidden;padding:12px;display:flex;flex-direction:column;flex:none">
      <span style="font-size:6.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.85">${t.hero.kicker}</span>
      <b style="font-size:15px;line-height:1.1;margin-top:4px;letter-spacing:-.01em">${t.hero.title}</b>
      <span style="margin-top:6px;align-self:flex-start;background:#fff;color:${t.color};font-weight:800;font-size:11px;padding:3px 8px;border-radius:4px">${t.hero.deal}</span>
      <span style="font-size:7px;margin-top:4px;opacity:.9">${t.hero.sub}</span>
      <span style="position:absolute;left:12px;bottom:12px;background:#fff;color:${t.color};font-size:7px;font-weight:700;padding:4px 9px;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.25)">${w.cta}</span>
    </div>
    <div style="padding:6px 6px 0;display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:9px">${w.list}</b><span style="font-size:6.5px;color:${ui.accent};font-weight:600">Ver todo</span></div>
    <div style="padding:6px 6px 0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px">
      ${t.products.map(([e, n, f, pr]) => `<div style="border:1px solid ${ui.line};background:${ui.tile};border-radius:6px;padding:6px;display:flex;flex-direction:column;gap:3px">
        <img src="photos/${e}.webp" alt="" style="height:44px;width:100%;border-radius:4px;object-fit:cover;display:block;background:${ui.soft}">
        <b style="font-size:7.5px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${n}</b>
        <span style="font-size:6px;color:${ui.muted}">${f}</span>
        <span style="display:flex;justify-content:space-between;align-items:center"><b class="num" style="font-size:7.5px">${pr}</b><span style="width:15px;height:15px;border-radius:4px;background:${t.color};color:#fff;display:grid;place-items:center;font-size:10px;font-weight:700;line-height:1">${w.add}</span></span>
      </div>`).join("")}
    </div>
    </div>`;
};

for (const el of document.querySelectorAll("[data-screen]")) {
  const name = el.dataset.screen;
  if (name === "store") el.innerHTML = `<div class="inner">${storefront(el.dataset.store)}</div>`;
  else if (phones[name]) el.innerHTML = `<div class="inner">${phones[name]()}</div>`;
  else if (desktops[name]) el.innerHTML = desktops[name]();
  else throw new Error(`Unknown screen: ${name}`);
}
