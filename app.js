const demoAdminCredentials = { user: "Mar", password: "Damas" };
const state = { page: "resumen", query: "", status: "Todos", modal: null, detail: null, driverView: "all", commType: "lineas", commTab: "lineas", planQuery: "", planSchedule: "Todos", planSector: "Santiponce", selectedPlan: "4B", assignmentDriver: "3434", editScope: "permanent", assignmentDate: "2026-06-22", assignmentView: "day", driverCodeQuery: "", selectedAssignmentKey: null, pendingPlanChange: null, isAuthenticated: localStorage.getItem("busappAdminDemoSession") === "ok", loginError: "" };

const planSchedules = [
  { id: "Mañana", subtitle: "Lunes a viernes", plans: ["1A", "2A", "3A", "4A", "5A", "6A", "7A", "8A", "10A", "11A"] },
  { id: "Tarde", subtitle: "Lunes a viernes", plans: ["1B", "2B", "3B", "4B", "5B", "6B", "7B", "8B", "10B", "11B"] },
  { id: "Noche", subtitle: "Turno especial", plans: ["9B"] },
  { id: "Sábados", subtitle: "Fin de semana", plans: ["1S", "2S", "3S", "4S", "5S", "6S", "7S", "8S"] },
  { id: "Domingos y festivos", subtitle: "Mismo servicio en festivos", plans: ["1D", "2D", "3D", "4D", "5D", "6D", "7D"] },
];

const planSectors = [
  { id: "Santiponce", lines: ["87", "317", "88", "89", "98", "319", "331"], routes: { "87": "Sevilla ↔ Santiponce", "317": "Sevilla ↔ Las Pajanosas", "88": "Sevilla ↔ Castilblanco", "89": "Sevilla ↔ Castilblanco", "98": "Sevilla ↔ Valencina", "319": "Sevilla ↔ Barriada de la Cruz", "331": "Sevilla ↔ Albaida" } },
  { id: "Albaida", lines: ["331", "332", "333", "342"], routes: { "331": "Sevilla ↔ Albaida", "332": "Sevilla ↔ Olivares", "333": "Sevilla ↔ Valencina", "342": "Sevilla ↔ Camas" } },
  { id: "Escolar", lines: ["ESC-1", "ESC-2", "ESC-3"], routes: { "ESC-1": "Centro escolar ↔ Santiponce", "ESC-2": "Centro escolar ↔ Castilblanco", "ESC-3": "Centro escolar ↔ Albaida" } },
  { id: "Lanzadera", lines: ["LZ-1", "LZ-2"], routes: { "LZ-1": "Aparcamiento ↔ Centro", "LZ-2": "Estación ↔ Polígono" } },
  { id: "Largo", lines: ["401", "402", "403"], routes: { "401": "Sevilla ↔ Ruta larga Norte", "402": "Sevilla ↔ Ruta larga Oeste", "403": "Sevilla ↔ Ruta larga Sierra" } },
  { id: "Benacazón", lines: ["160", "161", "162"], routes: { "160": "Sevilla ↔ Benacazón", "161": "Sevilla ↔ Umbrete", "162": "Sevilla ↔ Sanlúcar la Mayor" } },
  { id: "Cárcel", lines: ["CR-1", "CR-2"], routes: { "CR-1": "Sevilla ↔ Centro penitenciario", "CR-2": "Tomares ↔ Centro penitenciario" } },
  { id: "Morón", lines: ["M-1", "M-2", "M-3"], routes: { "M-1": "Sevilla ↔ Morón", "M-2": "Morón ↔ Arahal", "M-3": "Sevilla ↔ Marchena" } },
  { id: "Gines", lines: ["157", "158", "159"], routes: { "157": "Sevilla ↔ Gines", "158": "Sevilla ↔ Bormujos", "159": "Sevilla ↔ Espartinas" } },
  { id: "Parcela", lines: ["P-1", "P-2"], routes: { "P-1": "Parcela ↔ Sevilla", "P-2": "Parcela ↔ Polígono" } },
];

const planCatalog = planSectors.flatMap((sector, sectorIndex) => planSchedules.flatMap((group, groupIndex) => group.plans.map((code, index) => {
  const line = sector.lines[(groupIndex + index) % sector.lines.length];
  const isAfternoon = group.id === "Tarde" || group.id === "Noche";
  return { code, sector: sector.id, schedule: group.id, days: group.subtitle, line, route: sector.routes[line], start: isAfternoon ? "14:30" : "05:30", end: isAfternoon ? "01:15" : "16:15", services: 18, updated: "22/06/2026" };
})));

const planServiceTemplate = [
  ["14:30", "15:55", "Retén Plaza de Armas", "Retén", "1:25 h"],
  ["15:55", "16:00", "Pausa", "Presencia", "0:05 h"],
  ["16:00", "17:30", "outbound", "Ruta", "1:30 h"],
  ["17:30", "18:45", "inbound", "Ruta", "1:15 h"],
  ["18:45", "19:00", "Pausa", "Presencia", "0:15 h"],
  ["19:00", "19:30", "outbound", "Ruta", "0:30 h"],
  ["19:30", "20:00", "Pausa", "Presencia", "0:30 h"],
  ["20:00", "20:30", "inbound", "Ruta", "0:30 h"],
  ["20:30", "21:00", "Pausa", "Presencia", "0:30 h"],
  ["21:00", "21:30", "outbound", "Ruta", "0:30 h"],
  ["21:30", "22:00", "Pausa", "Presencia", "0:30 h"],
  ["22:00", "22:30", "inbound", "Ruta", "0:30 h"],
  ["22:30", "23:00", "Pausa", "Presencia", "0:30 h"],
  ["23:00", "23:30", "outbound", "Ruta", "0:30 h"],
  ["23:30", "00:00", "Pausa", "Presencia", "0:30 h"],
  ["00:00", "00:30", "inbound", "Ruta", "0:30 h"],
  ["00:30", "01:00", "Pausa", "Presencia", "0:30 h"],
  ["01:00", "01:15", "Sevilla → Taller", "Ruta", "0:15 h"],
];

const santiponceServiceLines = ["Retén", "Presencia", "87", "317", "Presencia", "87", "Presencia", "87", "Presencia", "87", "Presencia", "317", "Presencia", "87", "Presencia", "87", "Presencia", "Vacío"];
const planPermanentEdits = JSON.parse(localStorage.getItem("busappPlanPermanentEdits") || "{}");
const planTemporaryEdits = JSON.parse(localStorage.getItem("busappPlanTemporaryEdits") || "{}");

function savePlanEdits() {
  localStorage.setItem("busappPlanPermanentEdits", JSON.stringify(planPermanentEdits));
  localStorage.setItem("busappPlanTemporaryEdits", JSON.stringify(planTemporaryEdits));
}

function planKey(plan) {
  return `${plan.sector}:${plan.code}`;
}

function planServices(plan) {
  const key = planKey(plan);
  if (planPermanentEdits[key]) return planPermanentEdits[key];
  const [origin = "Sevilla", destination = "Santiponce"] = plan.route.split("↔").map(place => place.trim());
  const [planHour, planMinute] = plan.start.split(":").map(Number);
  const offset = planHour * 60 + planMinute - (14 * 60 + 30);
  const shiftTime = time => {
    const [hour, minute] = time.split(":").map(Number);
    const shifted = (hour * 60 + minute + offset + 1440) % 1440;
    return `${String(Math.floor(shifted / 60)).padStart(2, "0")}:${String(shifted % 60).padStart(2, "0")}`;
  };
  return planServiceTemplate.map(([start, end, route, type, duration], index) => [
    shiftTime(start),
    shiftTime(end),
    santiponceServiceLines[index] || plan.line,
    route === "outbound" ? `${origin} → ${destination}` : route === "inbound" ? `${destination} → ${origin}` : route,
    type,
    duration,
  ]);
}

function serviceRouteFromLine(line, fallbackRoute) {
  const routeMap = { "87": "Sevilla → Santiponce", "317": "Sevilla → Las Pajanosas", "88": "Sevilla → Castilblanco", "89": "Sevilla → Castilblanco", "98": "Sevilla → Valencina", "319": "Sevilla → Barriada de la Cruz", "331": "Sevilla → Albaida", "113": "Sevilla → Taller Camas", "Vacío": "Taller Camas → Sevilla", "Retén": "Retén Plaza de Armas", "Presencia": "Pausa" };
  return routeMap[line] || fallbackRoute || "Sevilla → Santiponce";
}

function serviceKindClass(type) {
  if (type === "Ruta") return "route";
  if (type === "Retén") return "standby";
  return "presence";
}

const assignments = [
  { driverId: "3434", sector: "Santiponce", plan: "4A", status: "plan", date: "2026-06-22", scope: "Base", note: "" },
  { driverId: "2187", sector: "Santiponce", plan: "5A", status: "plan", date: "2026-06-22", scope: "Base", note: "" },
  { driverId: "3021", sector: "Santiponce", plan: "3A", status: "plan", date: "2026-06-22", scope: "Puntual", note: "+ Línea 163 · 12:40" },
  { driverId: "3190", sector: "Santiponce", plan: "4B", status: "plan", date: "2026-06-22", scope: "Base", note: "" },
  { driverId: "1964", sector: "Albaida", plan: "1A", status: "plan", date: "2026-06-22", scope: "Base", note: "" },
  { driverId: "2778", sector: "Gines", plan: "2B", status: "plan", date: "2026-06-22", scope: "Base", note: "" },
];

const assignmentStates = [
  { id: "plan", label: "Plan asignado", route: "Plan asignado" },
  { id: "sin-plan", label: "Sin plan", route: "Sin plan" },
  { id: "descanso", label: "Descanso", route: "Descanso" },
  { id: "vacaciones", label: "Vacaciones", route: "Vacaciones" },
  { id: "baja", label: "Baja", route: "Baja" },
];

const baseDrivers = [
  { initials: "JM", name: "José Manuel Ruiz", id: "3434", service: "SAN4A", line: "170", bus: "1118", start: "05:50", end: "14:15", status: "En servicio", tone: "green", working: true },
  { initials: "MC", name: "María Carmen López", id: "2187", service: "SAN5A", line: "163", bus: "1133", start: "05:30", end: "13:50", status: "En servicio", tone: "green", working: true },
  { initials: "AR", name: "Antonio Rodríguez", id: "3021", service: "SAN3A", line: "170", bus: "1107", start: "06:10", end: "14:30", status: "En servicio", tone: "green", working: true },
  { initials: "LG", name: "Laura Gómez Pérez", id: "1964", service: "SAN1A", line: "186", bus: "1122", start: "06:00", end: "13:20", status: "En servicio", tone: "green", working: true },
  { initials: "FP", name: "Francisco Pérez", id: "2778", service: "REF-170", line: "170", bus: "1144", start: "11:30", end: "14:00", status: "Refuerzo", tone: "purple", working: true },
  { initials: "RS", name: "Rocío Sánchez", id: "2250", service: "DIS-24", line: "Discrecional", bus: "1101", start: "10:45", end: "15:30", status: "Discrecional", tone: "teal", working: true },
  { initials: "DP", name: "David Pérez Martín", id: "3190", service: "SAN4B", line: "170", bus: "1150", start: "14:30", end: "01:15", status: "Pendiente", tone: "amber", working: false },
];

const namePool = ["Alejandro Martín", "Carmen Vega", "Rafael Cano", "Isabel Molina", "Luis Herrera", "Nuria Campos", "Manuel Ortega", "Patricia Ruiz", "Sergio León", "Ana Prieto", "Miguel Santos", "Lucía Navarro", "Javier Romero", "Paula Moreno", "Diego Márquez", "Elena Suárez"];
const drivers = Array.from({ length: 140 }, (_, index) => {
  const existing = baseDrivers[index];
  if (existing) return existing;
  const id = String(2000 + index).padStart(4, "0");
  const name = `${namePool[index % namePool.length]} ${String.fromCharCode(65 + (index % 20))}.`;
  return { initials: name.split(" ").slice(0,2).map(part => part[0]).join(""), name, id, service: "Sin asignar", line: "-", bus: "-", start: "-", end: "-", status: "Disponible", tone: "blue", working: false };
});

const workSheets = {};

function assignmentKey(item) {
  return `${item.date}|${item.driverId}`;
}

function assignmentState(item) {
  return assignmentStates.find(stateItem => stateItem.id === (item.status || "plan")) || assignmentStates[0];
}

function zeroHourWorkSheet(status) {
  const stateItem = assignmentStates.find(item => item.id === status) || assignmentStates[1];
  return [["00:00", "00:00", stateItem.label, stateItem.route, stateItem.label, "0:00 h"]];
}

function assignmentDisplay(item) {
  const stateItem = assignmentState(item);
  return stateItem.id === "plan" ? `Plan ${item.plan}` : stateItem.label;
}

function ensureWorkSheet(item) {
  const key = assignmentKey(item);
  if (!workSheets[key]) {
    const plan = planCatalog.find(plan => plan.sector === item.sector && plan.code === item.plan);
    const services = (item.status || "plan") === "plan" && plan ? planServices(plan).map(row => [...row]) : zeroHourWorkSheet(item.status || "descanso");
    workSheets[key] = { key, assignment: item, services, temporary: item.scope === "Puntual" || (item.status || "plan") !== "plan" };
  }
  return workSheets[key];
}

assignments.forEach(ensureWorkSheet);

const serviceTimeline = [
  { time: "11:50", plan: "4A", line: "170", route: "Sevilla → Santiponce", driver: "José Manuel Ruiz", bus: "1118", status: "En curso", tone: "green" },
  { time: "11:50", plan: "3A", line: "170", route: "Santiponce → Sevilla", driver: "Antonio Rodríguez", bus: "1107", status: "En curso", tone: "green" },
  { time: "12:05", plan: "REF-170", line: "170", route: "Sevilla → Santiponce", driver: "Francisco Pérez", bus: "1144", status: "Refuerzo", tone: "purple" },
  { time: "12:20", plan: "DIS-24", line: "Discrecional", route: "Sevilla → Itálica", driver: "Rocío Sánchez", bus: "1101", status: "Discrecional", tone: "teal" },
  { time: "12:30", plan: "4A", line: "170", route: "Santiponce → Sevilla", driver: "José Manuel Ruiz", bus: "1118", status: "Próximo", tone: "blue" },
  { time: "12:30", plan: "5A", line: "163", route: "Sevilla → Tomares", driver: "María Carmen López", bus: "1133", status: "Próximo", tone: "blue" },
  { time: "12:40", plan: "3A", line: "170", route: "Sevilla → Santiponce", driver: "Antonio Rodríguez", bus: "1107", status: "Próximo", tone: "blue" },
  { time: "13:10", plan: "1A", line: "186", route: "Sevilla → Sanlúcar la Mayor", driver: "Laura Gómez Pérez", bus: "1122", status: "Próximo", tone: "blue" },
];

const lineCommunications = [
  { line: "170", route: "SEVILLA - SANTIPONCE", date: "11/06", summary: "CORTE 11/06 A LAS 22:00 EN PAÑOLETA", status: "Activa", richDetail: true },
  { line: "163", route: "TOMARES - SEVILLA", date: "10/06 - 20/06", summary: "CORTE 10/06 CALLE PICASSO", status: "Activa" },
  { line: "157", route: "BORMUJOS - SEVILLA", date: "09/06", summary: "DESVÍO PROVISIONAL POR OBRAS EN AV. REPÚBLICA ARGENTINA", status: "Activa" },
  { line: "186", route: "SANLÚCAR LA MAYOR - SEVILLA", date: "08/06", summary: "RETRASOS ESTIMADOS POR ALTA AFLUENCIA", status: "Activa" },
  { line: "170", route: "SEVILLA - SANTIPONCE", date: "07/06", summary: "MODIFICACIÓN DE HORARIOS DESDE EL 07/06", status: "Activa" },
];

const companyCommunications = [
  { tag: "Importante", title: "Aparcamiento en zona de limpieza", body: "Todos los autobuses deberán aparcar en la zona de limpieza al finalizar el servicio.", date: "11/06/2025", time: "08:30" },
  { tag: "Aviso", title: "Cajero de liquidación cerrado", body: "El cajero de liquidación n° 2 permanecerá cerrado por mantenimiento.", date: "10/06/2025", time: "14:15" },
  { tag: "Importante", title: "Combustible ocupado", body: "En estos momentos el surtidor de combustible se encuentra ocupado. No se puede repostar.", date: "10/06/2025", time: "12:05" },
  { tag: "Información", title: "Reunión informativa", body: "Se convoca a todos los conductores a la reunión informativa el próximo 16/06 a las 10:00 en sala 1.", date: "09/06/2025", time: "09:00" },
  { tag: "Información", title: "Nuevos horarios línea 170", body: "A partir del 15/06 entran en vigor los nuevos horarios de la línea 170 Sevilla - Santiponce.", date: "08/06/2025", time: "16:45" },
];

const icons = {
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  bus: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M4 11h16M8 7h8M7 17h.01M17 17h.01M6 21v1M18 21v1"/>',
  msg: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
  alert: '<path d="M10.3 2.9 1.8 17a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 2.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  arrow: '<path d="m9 18 6-6-6-6"/>',
  trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
};

function icon(name) { return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`; }

const nav = [
  ["resumen", "grid", "Resumen"], ["conductores", "users", "Conductores"], ["planes", "file", "Planes"], ["asignaciones", "clock", "Asignaciones"], ["servicios", "bus", "Servicios en curso"],
  ["comunicaciones", "msg", "Comunicaciones"], ["documentos", "file", "Documentos"],
];

function shell(content) {
  return `<div class="shell">
    <aside class="sidebar">
      <div class="brand"><img src="assets/damas-grupo-interbus-transparent.png" alt="Damas Grupo Interbus"><span>GESTIÓN</span></div>
      <nav>${nav.map(([id, ico, label]) => `<button class="nav-item ${state.page === id ? "active" : ""}" data-page="${id}">${icon(ico)}<span>${label}</span></button>`).join("")}</nav>
      <div class="support"><span>¿Necesitas ayuda?</span><strong>Centro de soporte</strong><button>Contactar</button></div>
      <div class="user"><span class="avatar">M</span><span><strong>Mar</strong><small>Administración demo</small></span><button data-logout aria-label="Cerrar sesión">Salir</button></div>
    </aside>
    <main class="main"><header class="topbar"><div class="global-search">${icon("search")}<input placeholder="Buscar conductor, servicio o línea…"></div><button class="icon-button">${icon("bell")}<i></i></button><div class="today"><span>Hoy</span><strong>22 junio 2026</strong></div></header>${content}</main>
    ${state.modal ? activeModal() : ""}
    ${state.detail ? communicationDetailModal() : ""}
  </div>`;
}

function loginPage() {
  return `<main class="login-page">
    <section class="login-panel" aria-label="Acceso de administración">
      <div class="login-brand"><img src="assets/damas-grupo-interbus-transparent.png" alt="Damas Grupo Interbus"><span>DEMO BUSAPP</span></div>
      <div class="login-copy">
        <p class="eyebrow">ACCESO DE ADMINISTRACIÓN</p>
        <h1>Panel de gestión</h1>
        <p>Demo privada para mostrar planificación, asignaciones y comunicaciones conectadas con la app móvil de conductores.</p>
      </div>
      <form class="login-form" data-login-form>
        <label>Usuario<input id="login-user" autocomplete="username" value="Mar"></label>
        <label>Contraseña<input id="login-password" type="password" autocomplete="current-password" value="Damas"></label>
        ${state.loginError ? `<p class="login-error" role="alert">${state.loginError}</p>` : ""}
        <button class="primary" type="submit">${icon("arrow")}Entrar en administración</button>
      </form>
      <p class="login-demo-note">Modo demo · damassev.busapp.mimoriregalos.es</p>
    </section>
  </main>`;
}

function summary() {
  const stats = [
    ["Conductores activos", "6", "Trabajando ahora", "users", "navy", "drivers"],
    ["Servicios de hoy", "36", "8 actualmente visibles", "bus", "blue", "services"],
    ["Comunicaciones activas", "10", "5 líneas · 5 comunicados", "msg", "green", "communications"],
  ];
  return `<section class="content">
    <div class="page-heading"><div><p class="eyebrow">CENTRO DE OPERACIONES</p><h1>Buenos días, Marta</h1><p>Esta es la situación de la operativa de hoy.</p></div><button class="primary" data-compose>${icon("plus")}Nueva comunicación</button></div>
    <div class="stats three">${stats.map(([label,value,note,ico,tone,action]) => `<button class="stat stat-button" data-summary-action="${action}"><span class="stat-icon ${tone}">${icon(ico)}</span><div><p>${label}</p><strong>${value}</strong><small>${note}</small></div>${icon("arrow")}</button>`).join("")}</div>
    <div class="dashboard-grid clean">
      <article class="card operation"><div class="card-title"><div><h2>Operativa de hoy</h2><p>Seguimiento de servicios en tiempo real</p></div><button data-page="servicios">Ver todos ${icon("arrow")}</button></div>
        <div class="progress-head"><span>28 de 36 servicios completados</span><strong>78%</strong></div><div class="progress"><i style="width:78%"></i></div>
        <div class="operation-legend"><span><i class="dot blue"></i><strong>28</strong> Finalizados</span><span><i class="dot green"></i><strong>6</strong> En servicio</span><span><i class="dot amber"></i><strong>2</strong> Próximos</span><span><i class="dot teal"></i><strong>2</strong> Refuerzo / discrecional</span></div>
      </article>
      <article class="card services-card"><div class="card-title"><div><h2>Servicios en curso</h2><p>Actualizados por hora de salida</p></div><button data-page="servicios">Ver cronología ${icon("arrow")}</button></div>${timelinePreview()}</article>
      <article class="card messages"><div class="card-title"><div><h2>Últimas comunicaciones</h2><p>Enviadas a los conductores</p></div><button data-page="comunicaciones">Ver todas ${icon("arrow")}</button></div>
        <div class="message"><span class="tag important">IMPORTANTE</span><strong>Aparcamiento en zona de limpieza</strong><p>Enviado a todos los conductores</p><small>Hoy · 08:30</small></div>
        <div class="message"><span class="tag info">INFORMACIÓN</span><strong>Nuevos horarios línea 170</strong><p>Enviado a 12 conductores</p><small>Ayer · 16:45</small></div>
      </article>
    </div>
  </section>`;
}

function driverTable(rows, compact = false) {
  return `<div class="table-wrap"><table class="drivers-table"><thead><tr><th>Conductor</th><th>Plan / servicio</th><th>Vehículo</th><th>Turno</th><th>Estado</th><th></th></tr></thead><tbody>${rows.map(d => `<tr class="driver-table-row" data-open-driver-sheet="${d.id}"><td><div class="driver no-initials featured-driver"><div><strong>${d.name}</strong><small>Nº ${d.id}</small></div></div></td><td><strong>${d.service}</strong></td><td>${d.bus}</td><td>${d.start} – ${d.end}</td><td><span class="status ${d.tone}"><i></i>${d.status}</span></td><td><button class="row-action" data-open-driver-sheet="${d.id}" aria-label="Abrir hoja de ${d.name}">${icon("arrow")}</button></td></tr>`).join("")}</tbody></table>${!rows.length ? '<div class="empty">No hay resultados con estos filtros.</div>' : ''}</div>`;
}

function driversPage() {
  const base = state.driverView === "active" ? drivers.filter(d => d.working) : drivers;
  const filtered = base.filter(d => (state.status === "Todos" || d.status === state.status) && `${d.name} ${d.id} ${d.service}`.toLowerCase().includes(state.query.toLowerCase()));
  return `<section class="content"><div class="page-heading"><div><p class="eyebrow">EQUIPO</p><h1>${state.driverView === "active" ? "Conductores activos" : "Conductores"}</h1><p>${state.driverView === "active" ? "Personal trabajando actualmente en algún turno." : "Consulta la actividad y asignación diaria del personal."}</p></div><button class="primary">${icon("plus")}Añadir conductor</button></div>
    <article class="card directory"><div class="filters"><label class="local-search">${icon("search")}<input id="driver-search" value="${state.query}" placeholder="Buscar conductor…"></label><div class="chips">${["Todos","En servicio","Refuerzo","Discrecional","Pendiente"].map(s => `<button class="${state.status === s ? "active" : ""}" data-status="${s}">${s}</button>`).join("")}</div>${state.driverView === "active" ? '<button class="clear-view" data-all-drivers>Ver plantilla completa</button>' : ''}</div>${driverTable(filtered)}</article></section>`;
}

function timelinePreview() {
  return `<div class="mini-timeline">${serviceTimeline.slice(0,4).map(s => `<div><time>${s.time}</time><span><strong>Plan ${s.plan} · ${s.line}</strong><small>${s.route}</small></span><em class="status ${s.tone}">${s.status}</em></div>`).join("")}</div>`;
}

function servicesPage() {
  const groups = [...new Set(serviceTimeline.map(s => s.time))];
  return `<section class="content"><div class="page-heading"><div><p class="eyebrow">OPERATIVA EN TIEMPO REAL</p><h1>Servicios de hoy</h1><p>Ordenados por la hora de cada expedición, no por el inicio del plan.</p></div><div class="live-update"><i></i><span>Actualizado</span><strong>12:05</strong></div></div>
    <div class="service-note">${icon("clock")}<span><strong>Sólo se muestran planes en curso.</strong> Al finalizar un plan desaparece de esta vista. Los refuerzos y servicios discrecionales se incorporan mientras estén activos.</span></div>
    <article class="card timeline-card"><div class="timeline-head"><span>Hora</span><span>Expediciones agrupadas cronológicamente</span></div>${groups.map(time => `<section class="time-group"><time>${time}</time><div>${serviceTimeline.filter(s => s.time === time).map(s => `<article class="service-run"><div class="plan-badge">${s.plan}</div><div class="run-main"><span class="line-label">${s.line === "Discrecional" ? s.line : `Línea ${s.line}`}</span><strong>${s.route}</strong><small>${s.driver} · Vehículo ${s.bus}</small></div><span class="status ${s.tone}"><i></i>${s.status}</span></article>`).join("")}</div></section>`).join("")}</article></section>`;
}

function plansPage() {
  const query = state.planQuery.toLowerCase();
  const sectorPlans = planCatalog.filter(plan => plan.sector === state.planSector);
  const visible = sectorPlans
    .filter(plan => (state.planSchedule === "Todos" || plan.schedule === state.planSchedule) && `${plan.code} ${plan.route} ${plan.sector}`.toLowerCase().includes(query))
    .sort((a, b) => {
      const aServices = planServices(a);
      const bServices = planServices(b);
      const byStart = serviceMinutes(aServices[0]?.[0] || a.start) - serviceMinutes(bServices[0]?.[0] || b.start);
      return byStart || a.code.localeCompare(b.code, "es", { numeric: true });
    });
  const selected = sectorPlans.find(plan => plan.code === state.selectedPlan) || visible[0] || sectorPlans[0] || planCatalog[0];
  state.selectedPlan = selected.code;
  const selectedServices = planServices(selected);
  const selectedKey = planKey(selected);
  const hasPermanent = Boolean(planPermanentEdits[selectedKey]);
  const planLines = [...new Set(selectedServices.filter(([, , line]) => !["Retén", "Presencia", "Vacío"].includes(line)).map(([, , line]) => line))];
  return `<section class="content plans-admin"><div class="page-heading"><div><p class="eyebrow">BIBLIOTECA DE PLANES</p><h1>Planes</h1><p>Consulta y mantiene los planes base por sector. La asignación a conductores se gestiona en la pantalla de Asignaciones.</p></div><button class="primary" data-page="asignaciones">${icon("clock")}Ir a asignaciones</button></div>
    <div class="plan-context-banner"><span>${icon("file")}</span><div><strong>Sector de trabajo: ${state.planSector}</strong><p>Los planes pertenecen a un sector. No tienen línea principal: pueden tener ninguna, una o varias líneas dentro de su desglose.</p></div><em>${sectorPlans.length} planes base</em></div>
    <div class="plans-workspace">
      <article class="card plan-library"><div class="card-title"><div><h2>Catálogo de planes</h2><p>${visible.length} planes mostrados</p></div></div>
        <div class="plan-tools"><label class="sector-select"><span>Sector</span><select id="plan-sector">${planSectors.map(sector => `<option ${state.planSector === sector.id ? "selected" : ""}>${sector.id}</option>`).join("")}</select></label><label class="local-search">${icon("search")}<input id="plan-search" value="${state.planQuery}" placeholder="Buscar plan o línea…"></label><select id="plan-schedule"><option>Todos</option>${planSchedules.map(g => `<option ${state.planSchedule === g.id ? "selected" : ""}>${g.id}</option>`).join("")}</select></div>
        <div class="sector-coverage-note"><strong>${state.planSector}</strong><span>Biblioteca de planes base del sector</span></div>
        <div class="admin-plan-list">${visible.map(plan => { const services = planServices(plan); return `<button class="admin-plan-row compact-plan-row ${selected.code === plan.code ? "active" : ""}" data-plan="${plan.code}"><span class="plan-badge">${plan.code}</span><span><strong>Plan ${plan.code}</strong><small>${plan.schedule} · ${plan.days}</small></span><span class="plan-row-time"><strong>${services[0]?.[0] || plan.start} – ${services[services.length - 1]?.[1] || plan.end}</strong><small>${services.length} servicios</small></span>${icon("arrow")}</button>`; }).join("")}</div>
      </article>
      <aside class="plan-side">
        <article class="card plan-selected"><div class="selected-head"><span class="plan-badge large">${selected.code}</span><span><p class="eyebrow">PLAN BASE · ${selected.sector}</p><h2>Plan ${selected.code}</h2><small>${selected.schedule} · ${selected.days}</small></span><span class="status ${hasPermanent ? "green" : "blue"}"><i></i>${hasPermanent ? "Base editada" : "Base"}</span></div>
          <div class="plan-facts"><span><small>SECTOR</small><strong>${selected.sector}</strong></span><span><small>HORARIO</small><strong>${selectedServices[0]?.[0] || selected.start} – ${selectedServices[selectedServices.length - 1]?.[1] || selected.end}</strong></span><span><small>LÍNEAS</small><strong>${planLines.length ? planLines.join(", ") : "Retén"}</strong></span></div>
          <p class="route-summary"><strong>${selectedServices.length} servicios en el desglose</strong><br><span>Última actualización: ${selected.updated}</span></p>
          <div class="side-breakdown-head"><span><strong>Desglose del plan</strong><small>Todas las líneas y servicios del turno</small></span><em>${selectedServices.length} registros</em></div>
          <div class="side-service-list">
            ${selectedServices.map(([start, end, line, route, type, duration]) => `<article class="side-service-row">
              <time><strong>${start}</strong><span>${end}</span></time>
              <span class="side-service-line">${line}</span>
              <span class="side-service-copy"><strong>${route}</strong><small>${type} · Duración ${duration}</small></span>
            </article>`).join("")}
          </div>
          <div class="plan-actions"><button class="plan-view-button" data-open-plan>Ver plan completo</button><button class="primary" data-edit-plan="permanent">Editar plan</button></div>
        </article>
      </aside>
    </div>
  </section>`;
}

function formatDateEs(dateValue) {
  const [year, month, day] = dateValue.split("-");
  return `${day}/${month}/${year}`;
}

function assignmentForPlan(plan, date = state.assignmentDate) {
  return assignments.find(item => item.date === date && item.sector === plan.sector && item.plan === plan.code && (item.status || "plan") === "plan");
}

function assignmentForDriver(driverId, date = state.assignmentDate) {
  return assignments.find(item => item.date === date && item.driverId === driverId) || assignments.find(item => item.driverId === driverId);
}

function assignmentCoverage(sector = state.planSector, date = state.assignmentDate) {
  const plans = planCatalog.filter(plan => plan.sector === sector);
  const covered = plans.filter(plan => assignmentForPlan(plan, date));
  const uncovered = plans.filter(plan => !assignmentForPlan(plan, date));
  return { plans, covered, uncovered };
}

function dateParts(dateValue) {
  return dateValue.split("-").map(Number);
}

function addDays(dateValue, amount) {
  const [year, month, day] = dateParts(dateValue);
  const next = new Date(year, month - 1, day + amount);
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}-${String(next.getDate()).padStart(2, "0")}`;
}

function assignmentViewDays() {
  if (state.assignmentView === "month") {
    const [year, month] = dateParts(state.assignmentDate);
    return monthDays(year, month);
  }
  if (state.assignmentView === "week") {
    const [year, month, day] = dateParts(state.assignmentDate);
    const current = new Date(year, month - 1, day);
    const mondayOffset = (current.getDay() + 6) % 7;
    const monday = addDays(state.assignmentDate, -mondayOffset);
    return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
  }
  return [state.assignmentDate];
}

function assignmentViewLabel(days) {
  if (state.assignmentView === "month") {
    const [, month, year] = formatDateEs(days[0]).split("/");
    return `mes ${month}/${year}`;
  }
  if (state.assignmentView === "week") return `semana ${formatDateEs(days[0])} - ${formatDateEs(days[days.length - 1])}`;
  return formatDateEs(state.assignmentDate);
}

function assignmentRangeCoverage(plans, days) {
  const covered = days.flatMap(date => plans.filter(plan => assignmentForPlan(plan, date)).map(plan => ({ date, plan })));
  return { covered, uncoveredCount: Math.max(plans.length * days.length - covered.length, 0) };
}

function monthDays(year = 2026, month = 6) {
  const total = new Date(year, month, 0).getDate();
  return Array.from({ length: total }, (_, index) => `${year}-${String(month).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`);
}

function filteredDriversForAssignment() {
  const query = state.driverCodeQuery.trim().toLowerCase();
  const ordered = [...drivers].sort((a, b) => a.id.localeCompare(b.id, "es", { numeric: true }));
  if (!query) return ordered;
  return ordered.filter(driver => `${driver.id} ${driver.name}`.toLowerCase().includes(query));
}

function assignmentsPage() {
  const { plans, covered, uncovered } = assignmentCoverage();
  const viewDays = assignmentViewDays();
  const viewLabel = assignmentViewLabel(viewDays);
  const viewCoverage = assignmentRangeCoverage(plans, viewDays);
  const dayAssignments = assignments.filter(item => viewDays.includes(item.date) && item.sector === state.planSector);
  const selectedPlan = plans.find(plan => plan.code === state.selectedPlan) || uncovered[0] || plans[0];
  state.selectedPlan = selectedPlan?.code || "1A";
  const driverSuggestions = filteredDriversForAssignment();
  const selectedDriver = drivers.find(driver => driver.id === state.assignmentDriver) || driverSuggestions[0] || drivers[0];
  state.assignmentDriver = selectedDriver?.id || state.assignmentDriver;
  const days = monthDays(2026, 6);
  return `<section class="content assignments-admin"><div class="page-heading"><div><p class="eyebrow">CALENDARIO DE TRABAJO</p><h1>Asignaciones</h1><p>Planifica el mes, asigna planes por sector y crea la hoja de trabajo diaria del conductor.</p></div><button class="primary" data-import>${icon("file")}Importar planificación mensual</button></div>
    <div class="sync-banner"><span class="sync-icon">${icon("file")}</span><span><strong>Importación mensual simulada</strong><small>Origen configurado: carpeta o archivo .CSV, .XML, .XLS, .XLSX · editable después de importar</small></span><em><i></i>Junio 2026 cargado</em><button data-import>Configurar importación</button></div>
    <div class="assignment-toolbar card">
      <label class="sector-select"><span>Sector</span><select id="plan-sector">${planSectors.map(sector => `<option ${state.planSector === sector.id ? "selected" : ""}>${sector.id}</option>`).join("")}</select></label>
      <label class="sector-select assignment-date"><span>Día</span><input id="assignment-date" type="date" value="${state.assignmentDate}"></label>
      <div class="assignment-view-tabs"><button class="${state.assignmentView === "day" ? "active" : ""}" data-assignment-view="day">Día</button><button class="${state.assignmentView === "week" ? "active" : ""}" data-assignment-view="week">Semana</button><button class="${state.assignmentView === "month" ? "active" : ""}" data-assignment-view="month">Mes</button></div>
      <div class="assignment-kpis"><span><small>Cubiertos</small><strong>${state.assignmentView === "day" ? `${covered.length}/${plans.length}` : viewCoverage.covered.length}</strong></span><span><small>Sin cubrir</small><strong>${state.assignmentView === "day" ? uncovered.length : viewCoverage.uncoveredCount}</strong></span><span><small>${state.assignmentView === "day" ? "Conductores" : "Días"}</small><strong>${state.assignmentView === "day" ? drivers.length : viewDays.length}</strong></span></div>
    </div>
    <div class="month-strip">${days.map(day => { const count = assignments.filter(item => item.date === day && item.sector === state.planSector).length; const isActive = day === state.assignmentDate; const inRange = viewDays.includes(day); return `<button class="${isActive ? "active" : ""} ${inRange && !isActive ? "in-range" : ""}" data-assignment-date="${day}"><strong>${Number(day.slice(-2))}</strong><span>${count}/${plans.length}</span></button>`; }).join("")}</div>
    <div class="coverage-banner ${(state.assignmentView === "day" ? uncovered.length : viewCoverage.uncoveredCount) ? "warning" : "complete"}"><span>${icon((state.assignmentView === "day" ? uncovered.length : viewCoverage.uncoveredCount) ? "alert" : "users")}</span><div><strong>${state.assignmentView === "day" ? (uncovered.length ? `${uncovered.length} planes sin cubrir en ${state.planSector}` : `Sector ${state.planSector} cubierto`) : `${dayAssignments.length} hojas en ${viewLabel}`}</strong><p>${state.assignmentView === "day" ? (uncovered.length ? `Pendientes para ${formatDateEs(state.assignmentDate)}: ${uncovered.slice(0, 9).map(plan => plan.code).join(", ")}${uncovered.length > 9 ? ` y ${uncovered.length - 9} más` : ""}.` : "Todos los planes tienen hoja de trabajo asignada para este día.") : `${viewCoverage.covered.length} coberturas creadas de ${plans.length * viewDays.length} posibles en ${state.planSector}.`}</p></div><em>${state.assignmentView === "day" ? `${covered.length}/${plans.length}` : `${viewDays.length} días`}</em></div>
    <div class="assignment-workspace">
      <article class="card assignment-drivers"><div class="card-title"><div><h2>Conductores</h2><p>Ordenados por código de conductor</p></div><span class="count">${driverSuggestions.length}</span></div>
        <label class="local-search driver-code-search">${icon("search")}<input id="driver-code-search" value="${state.driverCodeQuery}" placeholder="Código conductor o nombre…"></label>
        <div class="assignment-driver-list">${driverSuggestions.map(driver => { const assigned = assignments.find(item => item.date === state.assignmentDate && item.driverId === driver.id); return `<button class="assignment-driver-row ${selectedDriver.id === driver.id ? "active" : ""} ${assigned ? "assigned" : ""}" data-pick-driver="${driver.id}"><span><strong>${driver.id}</strong><b>${driver.name}</b><small>${assigned ? assignmentDisplay(assigned) : "Sin asignación este día"}</small></span></button>`; }).join("")}</div>
      </article>
      <article class="card quick-assignment"><div class="card-title"><div><h2>Asignación rápida</h2><p>Selecciona el plan del sector para el conductor elegido</p></div><span class="count">${plans.length}</span></div>
        <div class="selected-driver-summary"><small>CONDUCTOR SELECCIONADO</small><strong>${selectedDriver.id} · ${selectedDriver.name}</strong><span>${assignments.find(item => item.date === state.assignmentDate && item.driverId === selectedDriver.id) ? `Ya tiene ${assignmentDisplay(assignments.find(item => item.date === state.assignmentDate && item.driverId === selectedDriver.id))}` : "Disponible para asignar"}</span></div>
        <div class="quick-plan-summary"><span class="plan-badge large">${selectedPlan?.code || "--"}</span><span><strong>${selectedPlan ? `Plan ${selectedPlan.code}` : "Sin plan pendiente"}</strong><small>${state.planSector} · ${selectedPlan?.schedule || ""}</small></span></div>
        <div class="assignment-plan-list quick-plan-list">${plans.map(plan => { const coveredPlan = assignmentForPlan(plan); return `<button class="assignment-plan-row ${selectedPlan.code === plan.code ? "active" : ""} ${coveredPlan ? "covered" : ""}" data-plan="${plan.code}"><span class="plan-badge">${plan.code}</span><span><strong>Plan ${plan.code}</strong><small>${plan.schedule} · ${planServices(plan).length} servicios${coveredPlan ? " · cubierto" : " · pendiente"}</small></span><em>${planServices(plan)[0]?.[0] || plan.start} – ${planServices(plan).at(-1)?.[1] || plan.end}</em></button>`; }).join("") || '<div class="empty compact">No hay planes para este sector.</div>'}</div>
        <button class="primary assign-workday" data-create-work-sheet ${selectedPlan ? "" : "disabled"}>${icon("plus")}Asignar y crear hoja de trabajo</button>
        <div class="special-assignment-actions"><small>O marcar al conductor sin plan:</small><div>${assignmentStates.filter(item => item.id !== "plan").map(item => `<button data-create-special="${item.id}">${item.label}</button>`).join("")}</div></div>
      </article>
      <article class="card assigned-work"><div class="card-title"><div><h2>Hojas de trabajo</h2><p>Asignaciones creadas para ${viewLabel}</p></div><span class="count">${dayAssignments.length}</span></div>
        <div class="work-sheet-list">${dayAssignments.map(item => { const driver = drivers.find(driver => driver.id === item.driverId); const sheet = ensureWorkSheet(item); const special = (item.status || "plan") !== "plan"; return `<div class="work-sheet-row ${special ? "special" : ""}"><span class="plan-badge">${special ? assignmentState(item).label.slice(0, 3).toUpperCase() : item.plan}</span><span><strong>${driver?.id || item.driverId} · ${driver?.name || "Conductor"}</strong><small>${formatDateEs(item.date)} · ${assignmentDisplay(item)} · ${item.sector} · ${sheet.services.length} servicios · ${sheet.temporary ? "Hoja única del día" : "Hoja base"}</small></span><button data-edit-work-sheet="${sheet.key}">Abrir hoja</button></div>`; }).join("") || '<div class="empty compact">Aún no hay hojas de trabajo para este rango.</div>'}</div>
      </article>
    </div>
  </section>`;
}

function communicationsPage() {
  const isLines = state.commTab === "lineas";
  return `<section class="content"><div class="page-heading"><div><p class="eyebrow">INFORMACIÓN AL CONDUCTOR</p><h1>Comunicaciones</h1><p>Gestiona exactamente la información que se muestra en la aplicación móvil.</p></div><button class="primary" data-compose>${icon("plus")}Nueva comunicación</button></div>
    <div class="comm-tabs"><button class="${isLines ? "active" : ""}" data-comm-tab="lineas">${icon("bus")}Líneas <span>${lineCommunications.length}</span></button><button class="${!isLines ? "active" : ""}" data-comm-tab="comunicados">${icon("msg")}Comunicados <span>${companyCommunications.length}</span></button></div>
    <article class="card comm-list">${isLines ? lineCommunications.map((item, index) => `<button class="comm-row comm-clickable" data-detail-type="lineas" data-detail-index="${index}"><span class="comm-symbol">${item.line}</span><span class="comm-copy"><strong>LÍNEA ${item.line} · ${item.route}</strong><p>${item.summary}</p><small>Fecha de incidencia · ${item.date}</small></span><span class="comm-end"><span class="status red"><i></i>${item.status}</span>${icon("arrow")}</span></button>`).join("") : companyCommunications.map((item, index) => `<button class="comm-row comm-clickable notice" data-detail-type="comunicados" data-detail-index="${index}"><span class="comm-symbol">${icon("msg")}</span><span class="comm-copy"><span class="tag ${item.tag === "Importante" ? "important" : item.tag === "Aviso" ? "warning" : "info"}">${item.tag.toUpperCase()}</span><strong>${item.title}</strong><p>${item.body}</p><small>${item.date} · ${item.time}</small></span><span class="comm-end">${icon("arrow")}</span></button>`).join("")}</article></section>`;
}

function communicationDetailModal() {
  const isLine = state.detail.type === "lineas";
  const item = isLine ? lineCommunications[state.detail.index] : companyCommunications[state.detail.index];
  if (!item) return "";
  const lineBody = item.richDetail ? `<h3>Modificación temporal de itinerario</h3><p>Desde las <strong>22:00 del miércoles 10 de junio</strong> hasta las <strong>05:00 del jueves 11 de junio</strong>, permanecerá cortado al tráfico el acceso a la calle Jándalo desde Radio Sevilla.</p><div class="detail-highlight"><span>${icon("bus")}</span><div><strong>Recorrido alternativo</strong><p>Acceso por calle Arjona → calle Reyes Católicos → calle Marqués de Paradas → calle Jándalo.</p></div></div><h3>Indicaciones para el servicio</h3><p>Las líneas que acceden habitualmente a la Estación de Autobuses Plaza de Armas por este itinerario deberán realizar el recorrido alternativo durante el periodo indicado.</p><p class="detail-muted">Aviso trasladado a la estación, empresas concesionarias, Ilunion y Oficina de Atención al Usuario.</p><a class="detail-download" href="assets/Aviso_Corte_Acceso_Plaza_Armas_Sevilla.pdf" download>Descargar PDF</a>` : `<h3>${item.summary}</h3><p>${item.summary}</p><div class="detail-highlight"><span>${icon("msg")}</span><div><strong>Información del comunicado</strong><p>Ten en cuenta este aviso durante tu servicio y consulta con coordinación si necesitas alguna aclaración.</p></div></div>`;
  const companyBody = `<h3>${item.title}</h3><p>${item.body}</p><div class="detail-highlight"><span>${icon("msg")}</span><div><strong>Información del comunicado</strong><p>Ten en cuenta este aviso durante tu servicio y consulta con coordinación si necesitas alguna aclaración.</p></div></div>`;
  return `<div class="modal-backdrop detail-backdrop"><section class="detail-modal"><button class="modal-close" data-detail-close aria-label="Cerrar detalle">×</button>
    <div class="detail-top"><span class="detail-icon">${icon(isLine ? "bus" : "msg")}</span><div><p class="eyebrow">DETALLE DEL AVISO</p><h2>${isLine ? `LÍNEA ${item.line}` : item.title}</h2><p>${isLine ? `${item.route} · ${item.date}` : `${item.tag} · ${item.date} · ${item.time}`}</p></div></div>
    <div class="detail-meta"><span><small>TIPO</small><strong>${isLine ? "Incidencia activa" : item.tag}</strong></span><span><small>${isLine ? "FECHA DE INCIDENCIA" : "PUBLICADO"}</small><strong>${isLine ? item.date : `${item.date} · ${item.time}`}</strong></span></div>
    <div class="detail-body conductor-copy">${isLine ? lineBody : companyBody}</div>
    <div class="detail-actions"><button class="primary" data-detail-close>Cerrar detalle</button></div>
  </section></div>`;
}

function placeholder() {
  const item = nav.find(n => n[0] === state.page);
  return `<section class="content"><div class="page-heading"><div><p class="eyebrow">GESTIÓN</p><h1>${item[2]}</h1><p>Área preparada para desarrollar el siguiente flujo de la demo.</p></div>${state.page === "comunicaciones" ? `<button class="primary" data-compose>${icon("plus")}Nueva comunicación</button>` : ""}</div><article class="card coming"><span class="stat-icon navy">${icon(item[1])}</span><h2>${item[2]}</h2><p>La navegación y la estructura ya están integradas. En la siguiente iteración definiremos juntos la información y las acciones de este módulo.</p><button data-page="resumen">Volver al resumen</button></article></section>`;
}

function composeModal() {
  const lines = state.commType === "lineas";
  return `<div class="modal-backdrop"><section class="modal"><button class="modal-close" data-close>×</button><p class="eyebrow">NUEVA PUBLICACIÓN</p><h2>Nueva comunicación</h2><p>La información se mostrará en la sección correspondiente de la app del conductor.</p><div class="type-picker"><button class="${lines ? "active" : ""}" data-comm-type="lineas">${icon("bus")}<span><strong>Líneas</strong><small>Incidencias de recorrido o tiempos</small></span></button><button class="${!lines ? "active" : ""}" data-comm-type="comunicados">${icon("msg")}<span><strong>Comunicados</strong><small>Instrucciones y comunicación interna</small></span></button></div>${lines ? `<label>Línea o líneas afectadas<input placeholder="Ej.: 170, 163"></label><label>Incidencia<textarea rows="5" placeholder="Describe el corte, desvío, retraso o cambio de recorrido…">Corte de acceso a Plaza de Armas por Pañoleta a partir de las 22:00. La línea 170 realizará el desvío señalizado.</textarea></label>` : `<label>Título<input placeholder="Título del comunicado" value="Aparcamiento en zona de limpieza"></label><label>Comunicado<textarea rows="5" placeholder="Escribe la instrucción, directiva o protocolo…">Todos los autobuses deberán aparcar en la zona de limpieza al finalizar el servicio.</textarea></label>`}<div class="modal-actions"><button data-close>Cancelar</button><button class="primary" data-send>Publicar en la app</button></div></section></div>`;
}

function activeModal() {
  if (state.modal === "compose") return composeModal();
  if (state.modal === "import") return importModal();
  if (state.modal === "assign") return assignmentModal();
  if (state.modal === "plan-detail") return planDetailModal();
  if (state.modal === "driver-sheet") return driverWorkSheetModal();
  if (state.modal === "confirm-plan-change") return confirmPlanChangeModal();
  if (state.modal === "edit-permanent" || state.modal === "edit-temporary") return planEditModal(state.modal === "edit-temporary");
  return "";
}

function driverWorkSheetModal() {
  const driver = drivers.find(item => item.id === state.assignmentDriver) || drivers[0];
  const assignment = assignmentForDriver(driver.id);
  const sheet = assignment ? ensureWorkSheet(assignment) : null;
  const plan = assignment ? planCatalog.find(item => item.sector === assignment.sector && item.code === assignment.plan) : null;
  return `<div class="modal-backdrop"><section class="modal driver-sheet-modal"><button class="modal-close" data-close>×</button><p class="eyebrow">HOJA DE TRABAJO</p><h2>${driver.name}</h2><p>Nº ${driver.id} · ${assignment ? formatDateEs(assignment.date) : formatDateEs(state.assignmentDate)}</p>
    ${assignment ? `<div class="driver-sheet-summary"><span><small>ASIGNACIÓN</small><strong>${assignmentDisplay(assignment)}</strong></span><span><small>SECTOR</small><strong>${assignment.sector}</strong></span><span><small>SERVICIOS</small><strong>${sheet.services.length}</strong></span></div>
    <div class="driver-sheet-list">${sheet.services.map(([start, end, line, route, type, duration]) => `<article><time><strong>${start}</strong><span>${end}</span></time><span class="side-service-line">${line}</span><span><strong>${route}</strong><small>${type} · ${duration}</small></span></article>`).join("")}</div>
    <div class="modal-actions"><button data-close>Cerrar</button><button class="primary" data-edit-driver-sheet="${sheet.key}">Editar hoja</button></div>` : `<div class="empty compact">Este conductor no tiene hoja de trabajo creada para la fecha seleccionada.</div><div class="modal-actions"><button data-close>Cerrar</button><button class="primary" data-go-assignments>Ir a asignaciones</button></div>`}
  </section></div>`;
}

function confirmPlanChangeModal() {
  const pending = state.pendingPlanChange;
  const driver = drivers.find(item => item.id === pending?.driverId);
  const current = assignments.find(item => item.date === pending?.date && item.driverId === pending?.driverId);
  const plan = planCatalog.find(item => item.sector === pending?.sector && item.code === pending?.plan);
  return `<div class="modal-backdrop"><section class="modal"><button class="modal-close" data-close>×</button><p class="eyebrow">CONFIRMAR CAMBIO</p><h2>Cambiar plan asignado</h2><p>Este conductor ya tiene una hoja para ese día. Si confirmas, se sustituirá por el plan seleccionado y se generará una hoja única del día.</p>
    <div class="assignment-change-warning"><span><small>CONDUCTOR</small><strong>${driver?.id || pending?.driverId} · ${driver?.name || "Conductor"}</strong></span><span><small>ANTES</small><strong>${current ? assignmentDisplay(current) : "Sin asignación"}</strong></span><span><small>AHORA</small><strong>Plan ${plan?.code || pending?.plan}</strong></span></div>
    <div class="modal-actions"><button data-close>Cancelar</button><button class="primary" data-confirm-plan-change>Confirmar cambio</button></div>
  </section></div>`;
}

function planDetailModal() {
  const plan = planCatalog.find(item => item.sector === state.planSector && item.code === state.selectedPlan) || planCatalog[0];
  const services = planServices(plan);
  return `<div class="modal-backdrop plan-detail-backdrop"><section class="plan-detail-modal" role="dialog" aria-modal="true" aria-labelledby="plan-detail-title">
    <header class="plan-detail-top">
      <div class="plan-detail-title"><span class="plan-badge large">${plan.code}</span><span><p class="eyebrow">PLAN COMPLETO · ${plan.sector}</p><h2 id="plan-detail-title">Plan ${plan.code}</h2><p>${plan.schedule} · ${plan.days}</p></span></div>
      <span class="status green"><i></i>Activo</span>
      <button class="modal-close" data-close aria-label="Cerrar detalle">×</button>
    </header>
    <div class="plan-detail-summary">
      <span><small>SECTOR</small><strong>${plan.sector}</strong><em>Plan base</em></span>
      <span><small>CONDUCCIÓN</small><strong>7:25 h</strong><em>Tiempo efectivo</em></span>
      <span><small>PRESENCIA</small><strong>3:20 h</strong><em>Retenes y pausas</em></span>
      <span><small>JORNADA</small><strong>10:45 h</strong><em>${plan.start} – ${plan.end}</em></span>
      <span><small>NOCTURNIDAD</small><strong>1:45 h</strong><em>Dieta: Sí</em></span>
    </div>
    <div class="plan-detail-body">
      <div class="plan-breakdown-heading"><div><p class="eyebrow">VISTA DEL CONDUCTOR</p><h3>Desglose completo del plan</h3></div><span>${services.length} líneas</span></div>
      <div class="company-service-breakdown">
        ${services.map(([start, end, line, route, type, duration]) => `<article class="company-service-card">
          <div class="company-service-main"><strong>${start}</strong><strong>${end}</strong><span class="company-service-line">${line}</span><span class="company-service-route">${route}</span></div>
          <div class="company-service-meta"><em class="service-kind ${serviceKindClass(type)}">${type}</em><strong class="company-service-duration">Duración ${duration}</strong></div>
        </article>`).join("")}
      </div>
    </div>
    <footer class="plan-detail-actions"><span>Última actualización: ${plan.updated}</span><button data-close>Cerrar</button><button class="primary" data-edit-from-detail>Editar plan base</button></footer>
  </section></div>`;
}

function importModal() {
  return `<div class="modal-backdrop"><section class="modal import-modal"><button class="modal-close" data-close>×</button><p class="eyebrow">IMPORTACIÓN AUTOMÁTICA</p><h2>Actualizar base de datos</h2><p>La demo simula la lectura de la carpeta definida previamente en Configuración.</p><div class="folder-box">${icon("file")}<span><small>CARPETA CONFIGURADA</small><strong>Red empresa / Planificación / Exportaciones</strong></span><span class="status green"><i></i>Conectada</span></div><div class="format-grid"><span><strong>.CSV</strong>Tablas</span><span><strong>.XML</strong>Intercambio</span><span><strong>.XLS</strong>Excel</span><span><strong>.XLSX</strong>Excel actual</span></div><label class="check-row"><input type="checkbox" checked> Actualizar planes existentes y crear los nuevos registros detectados</label><div class="modal-actions"><button data-close>Cancelar</button><button class="primary" data-run-import>Leer carpeta y actualizar</button></div></section></div>`;
}

function assignmentModal() {
  const plan = planCatalog.find(item => item.sector === state.planSector && item.code === state.selectedPlan);
  return `<div class="modal-backdrop"><section class="modal"><button class="modal-close" data-close>×</button><p class="eyebrow">NUEVA ASIGNACIÓN</p><h2>Asignar plan ${plan.code}</h2><p>El plan aparecerá en la aplicación del conductor seleccionado.</p><label>Conductor<select id="assignment-driver">${drivers.map(driver => `<option value="${driver.id}" ${state.assignmentDriver === driver.id ? "selected" : ""}>${driver.name} · Nº ${driver.id}</option>`).join("")}</select></label><label>Fecha de servicio<input type="date" value="2026-06-22"></label><label>Vehículo<input value="1118"></label><div class="assignment-hint"><strong>Plan base sin cambios</strong><span>Podrás modificar líneas o servicios únicamente para esta asignación después de guardarla.</span></div><div class="modal-actions"><button data-close>Cancelar</button><button class="primary" data-save-assignment>Asignar y publicar</button></div></section></div>`;
}

function planEditModal(temporary) {
  const sheet = temporary && state.selectedAssignmentKey ? workSheets[state.selectedAssignmentKey] : null;
  const currentAssignment = sheet?.assignment || { sector: state.planSector, plan: state.selectedPlan, status: "plan", date: state.assignmentDate, driverId: state.assignmentDriver };
  const plan = currentAssignment && (currentAssignment.status || "plan") === "plan"
    ? planCatalog.find(item => item.sector === currentAssignment.sector && item.code === currentAssignment.plan)
    : planCatalog.find(item => item.sector === state.planSector && item.code === state.selectedPlan);
  const safePlan = plan || planCatalog.find(item => item.sector === state.planSector) || planCatalog[0];
  const sectorPlans = planCatalog.filter(item => item.sector === (currentAssignment?.sector || safePlan.sector));
  const currentStatus = currentAssignment?.status || "plan";
  const services = sheet ? sheet.services : planServices(safePlan);
  const currentScope = temporary ? "temporary" : state.editScope;
  return `<div class="modal-backdrop"><section class="modal edit-plan-modal"><button class="modal-close" data-close>×</button><p class="eyebrow">${temporary ? "HOJA DE TRABAJO" : "EDITOR DE PLAN BASE"} · ${safePlan.sector}</p><h2>${temporary ? `Hoja diaria · ${assignmentDisplay(currentAssignment)}` : "Modificar plan"} ${temporary ? "" : safePlan.code}</h2><p>${temporary ? "Esta ficha es única para el conductor y el día seleccionado. Puedes cambiar el plan asignado o marcar una situación sin servicio." : "Edita el plan base del sector. Por defecto este cambio es definitivo y se aplicará a futuras hojas de trabajo."}</p>
    ${temporary ? `<div class="work-context-editor"><label>Tipo de asignación<select id="work-status">${assignmentStates.map(item => `<option value="${item.id}" ${currentStatus === item.id ? "selected" : ""}>${item.label}</option>`).join("")}</select></label><label class="work-plan-field ${currentStatus === "plan" ? "" : "hidden"}">Plan asignado<select id="work-plan" ${currentStatus === "plan" ? "" : "disabled"}>${sectorPlans.map(item => `<option value="${item.code}" ${(currentAssignment?.plan || safePlan.code) === item.code ? "selected" : ""}>Plan ${item.code} · ${item.schedule}</option>`).join("")}</select></label></div><div class="scope-warning temporary"><strong>Hoja única del día</strong><span>${formatDateEs(currentAssignment.date)} · conductor ${currentAssignment.driverId}. Si eliges sin plan, descanso, vacaciones o baja se guardará a cero horas y sin plan asignado.</span></div>` : `<div class="edit-scope-picker">
      <label class="${currentScope === "permanent" ? "active" : ""}"><input type="radio" name="edit-scope" value="permanent" ${currentScope === "permanent" ? "checked" : ""}><span><strong>Edición definitiva</strong><small>Actualiza el plan base desde ahora.</small></span></label>
      <label class="${currentScope === "temporary" ? "active" : ""}"><input type="radio" name="edit-scope" value="temporary" ${currentScope === "temporary" ? "checked" : ""}><span><strong>Edición temporal</strong><small>Aplica sólo a un día o rango de fechas.</small></span></label>
    </div><div class="scope-date-range ${currentScope === "temporary" ? "" : "hidden"}"><label>Desde<input id="temporary-start-date" type="date" value="${state.assignmentDate}"></label><label>Hasta<input id="temporary-end-date" type="date" value="${state.assignmentDate}"></label></div><div class="scope-warning ${currentScope === "temporary" ? "temporary" : ""}"><strong>${currentScope === "temporary" ? "Cambio temporal" : "Cambio definitivo"}</strong><span>${currentScope === "temporary" ? "Se crea una excepción para el rango indicado. El plan base queda intacto." : `Se actualiza el desglose base utilizado en futuras asignaciones del sector ${safePlan.sector}.`}</span></div>`}
    <div class="service-editor plan-service-editor"><div class="service-editor-head"><strong>Líneas y servicios del plan</strong><button data-add-service>${icon("plus")}Añadir línea / servicio</button></div>
      <div class="service-editor-grid">
        <div class="service-editor-labels"><span>Inicio</span><span>Fin</span><span>Línea</span><span>Recorrido</span><span>Tipo</span><span>Duración</span><span></span></div>
        <div class="service-editor-rows">
          ${services.map(([start, end, line, route, type, duration]) => editableServiceRow(start, end, line, route, type, duration)).join("")}
        </div>
      </div>
    </div>
    <label>Motivo del cambio<textarea rows="3" placeholder="Ej.: ajuste por obras, refuerzo de demanda, eliminar salida duplicada…"></textarea></label><div class="modal-actions"><button data-close>Cancelar</button><button class="primary" data-save-plan>${temporary ? "Guardar hoja de trabajo" : "Guardar plan base"}</button></div></section></div>`;
}

function editableServiceRow(start = "", end = "", line = "87", route = "", type = "Ruta", duration = "") {
  const resolvedRoute = route || serviceRouteFromLine(line);
  const durationValue = duration || "0:30 h";
  return `<div class="editable-service" data-editable-service>
    <input class="edit-start" value="${start}" aria-label="Inicio">
    <input class="edit-end" value="${end}" aria-label="Fin">
    <input class="edit-line" value="${line}" aria-label="Línea o servicio">
    <input class="edit-route" value="${resolvedRoute}" aria-label="Recorrido">
    <select class="edit-type" aria-label="Tipo"><option ${type === "Ruta" ? "selected" : ""}>Ruta</option><option ${type === "Presencia" ? "selected" : ""}>Presencia</option><option ${type === "Retén" ? "selected" : ""}>Retén</option></select>
    <input class="edit-duration" value="${durationValue}" aria-label="Duración">
    <button data-remove-service title="Eliminar línea / servicio">Eliminar</button>
  </div>`;
}

function render() {
  if (!state.isAuthenticated) {
    document.querySelector("#app").innerHTML = loginPage();
    bindLogin();
    return;
  }
  const pages = { resumen: summary, conductores: driversPage, planes: plansPage, asignaciones: assignmentsPage, servicios: servicesPage, comunicaciones: communicationsPage };
  const page = (pages[state.page] || placeholder)();
  document.querySelector("#app").innerHTML = shell(page);
  bind();
}

function refocusInput(id) {
  const input = document.querySelector(`#${id}`);
  if (!input) return;
  input.focus();
  const end = input.value.length;
  input.setSelectionRange(end, end);
}

function bindLogin() {
  document.querySelector("[data-login-form]")?.addEventListener("submit", event => {
    event.preventDefault();
    const user = document.querySelector("#login-user")?.value.trim();
    const password = document.querySelector("#login-password")?.value;
    if (user === demoAdminCredentials.user && password === demoAdminCredentials.password) {
      localStorage.setItem("busappAdminDemoSession", "ok");
      state.isAuthenticated = true;
      state.loginError = "";
      render();
      showToast("Acceso concedido a la administración demo");
      return;
    }
    state.loginError = "Usuario o contraseña incorrectos para esta demo.";
    render();
    document.querySelector("#login-user")?.focus();
  });
}

function bind() {
  document.querySelector("[data-logout]")?.addEventListener("click", () => {
    localStorage.removeItem("busappAdminDemoSession");
    state.isAuthenticated = false;
    state.loginError = "";
    render();
  });
  document.querySelectorAll("[data-page]").forEach(el => el.onclick = () => { state.page = el.dataset.page; if (state.page === "conductores") state.driverView = "all"; render(); });
  document.querySelectorAll("[data-compose]").forEach(el => el.onclick = () => { state.modal = "compose"; render(); });
  document.querySelectorAll("[data-close]").forEach(el => el.onclick = () => { state.modal = null; state.pendingPlanChange = null; render(); });
  document.querySelectorAll("[data-status]").forEach(el => el.onclick = () => { state.status = el.dataset.status; render(); });
  document.querySelectorAll("[data-comm-type]").forEach(el => el.onclick = () => { state.commType = el.dataset.commType; render(); });
  document.querySelectorAll("[data-comm-tab]").forEach(el => el.onclick = () => { state.commTab = el.dataset.commTab; render(); });
  document.querySelectorAll("[data-detail-type]").forEach(el => el.onclick = () => { state.detail = { type: el.dataset.detailType, index: Number(el.dataset.detailIndex) }; render(); });
  document.querySelectorAll("[data-detail-close]").forEach(el => el.onclick = () => { state.detail = null; render(); });
  document.querySelector("[data-all-drivers]")?.addEventListener("click", () => { state.driverView = "all"; state.status = "Todos"; render(); });
  document.querySelectorAll("[data-open-driver-sheet]").forEach(el => el.onclick = event => {
    event.stopPropagation();
    state.assignmentDriver = el.dataset.openDriverSheet;
    const assignment = assignmentForDriver(state.assignmentDriver);
    state.selectedAssignmentKey = assignment ? ensureWorkSheet(assignment).key : null;
    state.modal = "driver-sheet";
    render();
  });
  document.querySelector("[data-edit-driver-sheet]")?.addEventListener("click", e => {
    state.selectedAssignmentKey = e.currentTarget.dataset.editDriverSheet;
    const sheet = workSheets[state.selectedAssignmentKey];
    if (sheet) {
      state.planSector = sheet.assignment.sector;
      state.selectedPlan = sheet.assignment.plan || state.selectedPlan;
      state.assignmentDriver = sheet.assignment.driverId;
    }
    state.editScope = "temporary";
    state.modal = "edit-temporary";
    render();
  });
  document.querySelector("[data-go-assignments]")?.addEventListener("click", () => { state.page = "asignaciones"; state.modal = null; render(); });
  document.querySelectorAll("[data-summary-action]").forEach(el => el.onclick = () => { const action = el.dataset.summaryAction; if (action === "drivers") { state.page = "conductores"; state.driverView = "active"; state.status = "Todos"; } if (action === "services") state.page = "servicios"; if (action === "communications") state.page = "comunicaciones"; render(); });
  const search = document.querySelector("#driver-search");
  if (search) search.oninput = e => { state.query = e.target.value; render(); refocusInput("driver-search"); };
  document.querySelector("[data-send]")?.addEventListener("click", () => { state.modal = null; render(); showToast("Comunicación enviada correctamente"); });
  document.querySelector("#plan-search")?.addEventListener("input", e => { state.planQuery = e.target.value; render(); refocusInput("plan-search"); });
  document.querySelector("#plan-sector")?.addEventListener("change", e => {
    state.planSector = e.target.value;
    const firstPlan = planCatalog.find(plan => plan.sector === state.planSector && (state.planSchedule === "Todos" || plan.schedule === state.planSchedule)) || planCatalog.find(plan => plan.sector === state.planSector);
    state.selectedPlan = firstPlan?.code || "1A";
    render();
  });
  document.querySelector("#assignment-date")?.addEventListener("change", e => { state.assignmentDate = e.target.value; render(); });
  document.querySelectorAll("[data-assignment-date]").forEach(el => el.onclick = () => { state.assignmentDate = el.dataset.assignmentDate; render(); });
  document.querySelectorAll("[data-assignment-view]").forEach(el => el.onclick = () => { state.assignmentView = el.dataset.assignmentView; render(); });
  document.querySelector("#driver-code-search")?.addEventListener("input", e => { state.driverCodeQuery = e.target.value; render(); refocusInput("driver-code-search"); });
  document.querySelectorAll("[data-pick-driver]").forEach(el => el.onclick = () => { state.assignmentDriver = el.dataset.pickDriver; state.driverCodeQuery = el.dataset.pickDriver; render(); });
  document.querySelector("[data-create-work-sheet]")?.addEventListener("click", () => {
    const plan = planCatalog.find(item => item.sector === state.planSector && item.code === state.selectedPlan);
    const driver = drivers.find(item => item.id === state.assignmentDriver) || filteredDriversForAssignment()[0];
    if (!plan || !driver) return showToast("Selecciona plan y conductor");
    if (assignments.some(item => item.date === state.assignmentDate && item.sector === plan.sector && item.plan === plan.code)) return showToast("Ese plan ya tiene hoja de trabajo");
    if (assignments.some(item => item.date === state.assignmentDate && item.driverId === driver.id)) {
      state.pendingPlanChange = { driverId: driver.id, sector: plan.sector, plan: plan.code, date: state.assignmentDate };
      state.modal = "confirm-plan-change";
      return render();
    }
    const item = { driverId: driver.id, sector: plan.sector, plan: plan.code, status: "plan", date: state.assignmentDate, scope: "Base", note: "" };
    assignments.push(item);
    ensureWorkSheet(item);
    state.assignmentDriver = driver.id;
    state.driverCodeQuery = driver.id;
    render();
    showToast("Hoja de trabajo creada para el conductor");
  });
  document.querySelector("[data-confirm-plan-change]")?.addEventListener("click", () => {
    const pending = state.pendingPlanChange;
    if (!pending) return;
    const assignment = assignments.find(item => item.date === pending.date && item.driverId === pending.driverId);
    const plan = planCatalog.find(item => item.sector === pending.sector && item.code === pending.plan);
    if (!assignment || !plan) return showToast("No se pudo cambiar el plan");
    assignment.sector = plan.sector;
    assignment.plan = plan.code;
    assignment.status = "plan";
    assignment.scope = "Puntual";
    assignment.note = "Cambio de plan desde asignación rápida";
    const sheet = ensureWorkSheet(assignment);
    sheet.assignment = assignment;
    sheet.services = planServices(plan).map(row => [...row]);
    sheet.temporary = true;
    state.selectedAssignmentKey = sheet.key;
    state.pendingPlanChange = null;
    state.modal = null;
    render();
    showToast(`Plan cambiado a ${plan.code} y hoja diaria regenerada`);
  });
  document.querySelectorAll("[data-create-special]").forEach(el => el.onclick = () => {
    const driver = drivers.find(item => item.id === state.assignmentDriver) || filteredDriversForAssignment()[0];
    const status = el.dataset.createSpecial;
    const stateItem = assignmentStates.find(item => item.id === status);
    if (!driver || !stateItem) return showToast("Selecciona conductor");
    if (assignments.some(item => item.date === state.assignmentDate && item.driverId === driver.id)) return showToast("Ese conductor ya tiene asignación ese día");
    const item = { driverId: driver.id, sector: state.planSector, plan: "", status, date: state.assignmentDate, scope: "Especial", note: stateItem.label };
    assignments.push(item);
    ensureWorkSheet(item);
    state.assignmentDriver = driver.id;
    state.driverCodeQuery = driver.id;
    render();
    showToast(`${stateItem.label}: hoja a cero horas creada`);
  });
  document.querySelector("#plan-schedule")?.addEventListener("change", e => { state.planSchedule = e.target.value; render(); });
  document.querySelectorAll("[data-plan]").forEach(el => el.onclick = () => { state.selectedPlan = el.dataset.plan; state.modal = null; render(); });
  document.querySelector("[data-open-plan]")?.addEventListener("click", () => { state.modal = "plan-detail"; render(); });
  document.querySelector("[data-edit-from-detail]")?.addEventListener("click", () => { state.editScope = "permanent"; state.modal = "edit-permanent"; render(); });
  document.querySelectorAll("[data-import]").forEach(el => el.onclick = () => { state.modal = "import"; render(); });
  document.querySelector("[data-edit-plan]")?.addEventListener("click", () => { state.editScope = "permanent"; state.modal = "edit-permanent"; render(); });
  document.querySelectorAll("[data-edit-assignment]").forEach(el => el.onclick = () => { state.assignmentDriver = el.dataset.editAssignment; const item = assignments.find(item => item.driverId === state.assignmentDriver && item.sector === state.planSector && item.plan === state.selectedPlan); state.selectedAssignmentKey = item ? ensureWorkSheet(item).key : null; state.editScope = "temporary"; state.modal = "edit-temporary"; render(); });
  document.querySelectorAll("[data-edit-work-sheet]").forEach(el => el.onclick = () => { state.selectedAssignmentKey = el.dataset.editWorkSheet; const sheet = workSheets[state.selectedAssignmentKey]; if (sheet) { state.planSector = sheet.assignment.sector; state.selectedPlan = sheet.assignment.plan || state.selectedPlan; state.assignmentDriver = sheet.assignment.driverId; } state.editScope = "temporary"; state.modal = "edit-temporary"; render(); });
  document.querySelector("[data-save-assignment]")?.addEventListener("click", () => { const id = document.querySelector("#assignment-driver").value; assignments.push({ driverId: id, sector: state.planSector, plan: state.selectedPlan, status: "plan", date: "2026-06-22", scope: "Base", note: "" }); state.modal = null; render(); showToast("Plan asignado y publicado en la app del conductor"); });
  document.querySelector("[data-run-import]")?.addEventListener("click", () => { state.modal = null; render(); showToast("Importación simulada: 36 planes actualizados"); });
  document.querySelector("[data-add-service]")?.addEventListener("click", () => {
    openServiceDialog();
  });
  document.querySelectorAll("[data-remove-service]").forEach(el => el.onclick = () => { el.closest(".editable-service").remove(); });
  document.querySelector("#work-status")?.addEventListener("change", e => {
    const holder = document.querySelector(".service-editor-rows");
    const planCode = document.querySelector("#work-plan")?.value || state.selectedPlan;
    const plan = planCatalog.find(item => item.sector === state.planSector && item.code === planCode);
    const planField = document.querySelector(".work-plan-field");
    const planSelect = document.querySelector("#work-plan");
    planField?.classList.toggle("hidden", e.target.value !== "plan");
    if (planSelect) planSelect.disabled = e.target.value !== "plan";
    const rows = e.target.value === "plan" && plan ? planServices(plan) : zeroHourWorkSheet(e.target.value);
    if (holder) holder.innerHTML = rows.map(row => editableServiceRow(...row)).join("");
    bindServiceEditorActions();
  });
  document.querySelector("#work-plan")?.addEventListener("change", e => {
    const status = document.querySelector("#work-status")?.value || "plan";
    if (status !== "plan") return;
    const holder = document.querySelector(".service-editor-rows");
    const plan = planCatalog.find(item => item.sector === state.planSector && item.code === e.target.value);
    if (holder && plan) holder.innerHTML = planServices(plan).map(row => editableServiceRow(...row)).join("");
    bindServiceEditorActions();
  });
  document.querySelectorAll('input[name="edit-scope"]').forEach(el => el.onchange = () => {
    state.editScope = el.value;
    document.querySelectorAll(".edit-scope-picker label").forEach(label => label.classList.toggle("active", label.querySelector("input")?.checked));
    const warning = document.querySelector(".scope-warning");
    if (warning) {
      warning.classList.toggle("temporary", state.editScope === "temporary");
      warning.querySelector("strong").textContent = state.editScope === "temporary" ? "Cambio temporal" : "Cambio definitivo";
      warning.querySelector("span").textContent = state.editScope === "temporary" ? "Se crea una excepción para el rango indicado. El plan base queda intacto." : "Se actualiza el desglose base utilizado en futuras asignaciones.";
    }
    document.querySelector(".scope-date-range")?.classList.toggle("hidden", state.editScope !== "temporary");
  });
  document.querySelector("[data-save-plan]")?.addEventListener("click", () => {
    let rows = collectEditedServices();
    const wasWorkSheetEdit = state.modal === "edit-temporary" && state.selectedAssignmentKey && workSheets[state.selectedAssignmentKey];
    const workStatus = document.querySelector("#work-status")?.value || "plan";
    if (workStatus === "plan" && !rows.length) return showToast("El plan debe tener al menos una línea o servicio");
    const scope = document.querySelector('input[name="edit-scope"]:checked')?.value || state.editScope;
    if (wasWorkSheetEdit) {
      const assignment = workSheets[state.selectedAssignmentKey].assignment;
      const previousPlan = assignment.plan;
      assignment.status = workStatus;
      assignment.scope = workStatus === "plan" ? "Puntual" : "Especial";
      if (workStatus === "plan") {
        const newPlanCode = document.querySelector("#work-plan")?.value || assignment.plan || state.selectedPlan;
        const newPlan = planCatalog.find(item => item.sector === assignment.sector && item.code === newPlanCode);
        assignment.plan = newPlanCode;
        assignment.note = previousPlan !== newPlanCode ? `Cambio temporal de plan ${previousPlan || "sin plan"} a ${newPlanCode}` : "Hoja de trabajo modificada";
        rows = previousPlan !== newPlanCode && newPlan ? planServices(newPlan).map(row => [...row]) : rows;
      } else {
        const stateItem = assignmentState(assignment);
        assignment.plan = "";
        assignment.note = stateItem.label;
        rows = zeroHourWorkSheet(workStatus);
      }
      workSheets[state.selectedAssignmentKey].services = rows;
      workSheets[state.selectedAssignmentKey].temporary = true;
      state.editScope = "temporary";
    } else if (scope === "temporary") {
      const selectedPlan = planCatalog.find(item => item.sector === state.planSector && item.code === state.selectedPlan);
      const startDate = document.querySelector("#temporary-start-date")?.value || state.assignmentDate;
      const endDate = document.querySelector("#temporary-end-date")?.value || startDate;
      planTemporaryEdits[planKey(selectedPlan)] = { rows, startDate, endDate };
      state.editScope = "temporary";
    } else {
      const plan = planCatalog.find(item => item.sector === state.planSector && item.code === state.selectedPlan);
      planPermanentEdits[planKey(plan)] = rows;
      delete planTemporaryEdits[planKey(plan)];
      if (plan) {
        plan.start = rows[0][0];
        plan.end = rows[rows.length - 1][1];
        plan.services = rows.length;
        plan.updated = "22/06/2026";
      }
      state.editScope = "permanent";
    }
    savePlanEdits();
    state.modal = null;
    render();
    showToast(wasWorkSheetEdit ? "Hoja de trabajo actualizada sólo para ese día" : state.editScope === "temporary" ? "Edición temporal guardada para el rango indicado" : "Plan base actualizado definitivamente");
  });
  bindServiceEditorActions();
}

function openServiceDialog() {
  document.querySelector(".service-dialog-backdrop")?.remove();
  document.body.insertAdjacentHTML("beforeend", `<div class="modal-backdrop service-dialog-backdrop"><section class="modal service-dialog"><button class="modal-close" data-service-dialog-close>×</button><p class="eyebrow">NUEVO SERVICIO</p><h2>Añadir servicio a la hoja</h2><p>Completa el servicio y se insertará automáticamente en orden cronológico.</p>
    <div class="service-dialog-grid">
      <label>Inicio<input id="new-service-start" value="" placeholder="14:30"></label>
      <label>Fin<input id="new-service-end" value="" placeholder="15:00"></label>
      <label>Línea / servicio<input id="new-service-line" value="87" placeholder="87, Retén, Vacío…"></label>
      <label>Tipo<select id="new-service-type"><option>Ruta</option><option>Presencia</option><option>Retén</option></select></label>
      <label class="wide">Recorrido<input id="new-service-route" value="Sevilla → Santiponce" placeholder="Origen → destino"></label>
      <label>Duración<input id="new-service-duration" value="0:30 h" placeholder="0:30 h"></label>
    </div>
    <div class="modal-actions"><button data-service-dialog-close>Cancelar</button><button class="primary" data-confirm-service-add>Añadir servicio</button></div>
  </section></div>`);
  document.querySelectorAll("[data-service-dialog-close]").forEach(el => el.onclick = () => document.querySelector(".service-dialog-backdrop")?.remove());
  const lineInput = document.querySelector("#new-service-line");
  const routeInput = document.querySelector("#new-service-route");
  lineInput?.addEventListener("change", () => {
    if (routeInput && !routeInput.dataset.touched) routeInput.value = serviceRouteFromLine(lineInput.value.trim(), routeInput.value);
  });
  routeInput?.addEventListener("input", () => { routeInput.dataset.touched = "true"; });
  document.querySelector("[data-confirm-service-add]")?.addEventListener("click", () => {
    const row = [
      document.querySelector("#new-service-start")?.value.trim() || "00:00",
      document.querySelector("#new-service-end")?.value.trim() || "00:00",
      document.querySelector("#new-service-line")?.value.trim() || "87",
      document.querySelector("#new-service-route")?.value.trim() || serviceRouteFromLine("87"),
      document.querySelector("#new-service-type")?.value || "Ruta",
      document.querySelector("#new-service-duration")?.value.trim() || "0:30 h",
    ];
    const holder = document.querySelector(".service-editor-rows");
    holder?.insertAdjacentHTML("beforeend", editableServiceRow(...row));
    sortEditableServices();
    bindServiceEditorActions();
    document.querySelector(".service-dialog-backdrop")?.remove();
  });
}

function serviceMinutes(timeValue) {
  const [hour = 0, minute = 0] = timeValue.split(":").map(Number);
  const total = (Number.isFinite(hour) ? hour : 0) * 60 + (Number.isFinite(minute) ? minute : 0);
  return total < 240 ? total + 1440 : total;
}

function sortEditableServices() {
  const holder = document.querySelector(".service-editor-rows");
  if (!holder) return;
  [...holder.querySelectorAll("[data-editable-service]")]
    .sort((a, b) => serviceMinutes(a.querySelector(".edit-start")?.value || "00:00") - serviceMinutes(b.querySelector(".edit-start")?.value || "00:00"))
    .forEach(row => holder.appendChild(row));
}

function bindServiceEditorActions() {
  document.querySelectorAll("[data-remove-service]").forEach(el => el.onclick = () => { el.closest(".editable-service").remove(); });
  document.querySelectorAll(".edit-line").forEach(input => input.onchange = () => {
    const row = input.closest(".editable-service");
    const route = row?.querySelector(".edit-route");
    if (route && !route.dataset.touched) route.value = serviceRouteFromLine(input.value.trim(), route.value);
  });
  document.querySelectorAll(".edit-route").forEach(input => input.oninput = () => { input.dataset.touched = "true"; });
}

function collectEditedServices() {
  sortEditableServices();
  return [...document.querySelectorAll("[data-editable-service]")].map(row => {
    const start = row.querySelector(".edit-start").value.trim();
    const end = row.querySelector(".edit-end").value.trim();
    const line = row.querySelector(".edit-line").value.trim() || "87";
    const route = row.querySelector(".edit-route").value.trim() || serviceRouteFromLine(line);
    const type = row.querySelector(".edit-type").value;
    const duration = row.querySelector(".edit-duration").value.trim() || "0:30 h";
    return [start, end, line, route, type, duration];
  }).filter(([start, end, line, route]) => start && end && line && route);
}

function showToast(message = "Cambios guardados correctamente") {
  const toast = document.createElement("div"); toast.className = "toast"; toast.textContent = message; document.body.append(toast); setTimeout(() => toast.remove(), 2800);
}

render();
