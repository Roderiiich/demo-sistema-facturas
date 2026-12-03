/**
 * ============================================================================
 * LÓGICA FRONTEND (MAQUETA INTERACTIVA) — GESTIÓN DE FACTURAS MUNI TOMÉ
 * Datos de ejemplo extraídos de las planillas reales 2025–2026 de la DAF.
 * ============================================================================
 */

// 1. Dataset inicial simulado en memoria
let facturas = [
    {
        id: 1,
        iddoc: "1448889",
        rut: "76.518.830-K",
        proveedor: "SOCIEDAD CONSTRUCTORA NAHUEN",
        folio: "1345",
        valor: 12450000,
        fechaEmision: "2026-11-15",
        fechaIngreso: "2026-11-17",
        diasTranscurridos: 14,
        glosa: "PROYECTO CONSTRUCCION CASETAS SANITARIAS EN RAFAEL E.P. N° 19",
        oc: "1050",
        licitacion: "E.P. N° 19",
        certRecepcion: "62750",
        memo: "83046",
        unidadVB: "DOM (Firmado)",
        estado: "EN_PAGO_FINANZAS",
        fechaDerivacion: "2026-11-26",
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "17/11/2026", oficina: "Oficina de Partes", detalle: "Ingreso documento y asignación Providencia N° 1448889" },
            { fecha: "18/11/2026", oficina: "Recepción Egresos", detalle: "Digitación tributaria base completada" },
            { fecha: "24/11/2026", oficina: "Adquisiciones", detalle: "Adjunta O/C 1050, Cert. Recepción 62750 y V°B° DOM" },
            { fecha: "26/11/2026", oficina: "Depto. Finanzas", detalle: "En cola de pago para emisión de Decreto" }
        ]
    },
    {
        id: 2,
        iddoc: "1457402",
        rut: "76.197.474-2",
        proveedor: "TORNERIA ALEX LEIVA EIRL",
        folio: "804",
        valor: 4807144,
        fechaEmision: "2026-11-10",
        fechaIngreso: "2026-11-12",
        diasTranscurridos: 19,
        glosa: "SERVICIO DE REPARACION MAQUINARIA MUNICIPAL",
        oc: "326-978",
        licitacion: "2656-21-LR25",
        certRecepcion: "62604",
        memo: "32560",
        unidadVB: "OPERACIONES (En firma)",
        estado: "EN_FIRMA_EXTERNA",
        fechaDerivacion: "2026-11-25",
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "12/11/2026", oficina: "Oficina de Partes", detalle: "Ingreso documento y asignación Providencia N° 1457402" },
            { fecha: "14/11/2026", oficina: "Recepción Egresos", detalle: "Registro datos base y cruce SII" },
            { fecha: "25/11/2026", oficina: "Adquisiciones", detalle: "Enviada a Dirección de Operaciones para firma recepción conforme" }
        ]
    },
    {
        id: 3,
        iddoc: "6284",
        rut: "76.033.306-9",
        proveedor: "CONSTRUCTORA SAN MARCO LTDA",
        folio: "101",
        valor: 10107914,
        fechaEmision: "2026-11-04",
        fechaIngreso: "2026-11-05",
        diasTranscurridos: 26,
        glosa: "OBRAS CIVILES Y MEJORAMIENTO ESPACIO PUBLICO",
        oc: "740",
        licitacion: "2656-14-LP26",
        certRecepcion: "50044",
        memo: "37677",
        unidadVB: "DOM",
        estado: "DEVUELTO",
        fechaDerivacion: "2026-11-28",
        decreto: "",
        egreso: "",
        observacion: "Falta timbre y firma original de Recepción Conforme del ITO de la DOM.",
        historial: [
            { fecha: "05/11/2026", oficina: "Oficina de Partes", detalle: "Ingreso documento Providencia N° 6284" },
            { fecha: "18/11/2026", oficina: "Adquisiciones", detalle: "Derivada a Finanzas con O/C 740" },
            { fecha: "28/11/2026", oficina: "Depto. Finanzas", detalle: "DEVUELTO: Falta timbre y firma original de Recepción Conforme del ITO de la DOM." }
        ]
    },
    {
        id: 4,
        iddoc: "1456852",
        rut: "5.931.492-0",
        proveedor: "FERNANDO PEREZ RODRIGUEZ",
        folio: "ARRIENDO 11",
        valor: 2018750,
        fechaEmision: "2026-11-24",
        fechaIngreso: "2026-11-25",
        diasTranscurridos: 6,
        glosa: "ARRIENDO INMUEBLE BIBLIOTECA MUNICIPAL NOVIEMBRE 2026",
        oc: "1107",
        licitacion: "CONTRATO ARRIENDO",
        certRecepcion: "",
        memo: "D-956",
        unidadVB: "DIDECO",
        estado: "EN_ADQUISICIONES",
        fechaDerivacion: "2026-11-26",
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "25/11/2026", oficina: "Oficina de Partes", detalle: "Ingreso documento Providencia N° 1456852" },
            { fecha: "26/11/2026", oficina: "Recepción Egresos", detalle: "Digitación inicial completada, pasa a Adquisiciones" }
        ]
    },
    {
        id: 5,
        iddoc: "1457408",
        rut: "90.299.000-3",
        proveedor: "TELSUR S.A.",
        folio: "13480504",
        valor: 714268,
        fechaEmision: "2026-11-28",
        fechaIngreso: "2026-11-30",
        diasTranscurridos: 1,
        glosa: "SERVICIO INTERNET Y ENLACE DE DATOS MUNICIPAL",
        oc: "",
        licitacion: "",
        certRecepcion: "",
        memo: "",
        unidadVB: "",
        estado: "DIGITACION_EGRESOS",
        fechaDerivacion: "2026-11-30",
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "30/11/2026", oficina: "Oficina de Partes", detalle: "Ingreso electrónico y asignación ID_doc 1457408" }
        ]
    },
    {
        id: 6,
        iddoc: "6377",
        rut: "76.465.237-1",
        proveedor: "MULTICOMERCIAL CHILLAN LTDA",
        folio: "7709",
        valor: 505274,
        fechaEmision: "2026-11-02",
        fechaIngreso: "2026-11-03",
        diasTranscurridos: 12,
        glosa: "ADQUISICION MATERIALES DE FERRETERIA Y MANTENCION",
        oc: "870",
        licitacion: "CM",
        certRecepcion: "49982",
        memo: "2013",
        unidadVB: "BODEGA (Conforme)",
        estado: "PAGADO",
        fechaDerivacion: "2026-11-15",
        decreto: "2858",
        egreso: "4410",
        observacion: "",
        historial: [
            { fecha: "03/11/2026", oficina: "Oficina de Partes", detalle: "Ingreso Providencia N° 6377" },
            { fecha: "10/11/2026", oficina: "Adquisiciones", detalle: "Expediente completo derivado a Finanzas" },
            { fecha: "15/11/2026", oficina: "Depto. Finanzas", detalle: "PAGADO — Decreto N° 2858 / Egreso N° 4410 (Reloj detenido en 12 días)" }
        ]
    }
];

// Utilidades de formato
const formatCLP = (num) => "$" + Number(num || 0).toLocaleString("es-CL");

function getSemaforoBadge(f) {
    if (f.estado === "PAGADO") {
        return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-300">🛑 ${f.diasTranscurridos}d (Pagado)</span>`;
    }
    if (f.diasTranscurridos >= 23 || f.estado === "DEVUELTO") {
        return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-800 border border-red-300">🔴 ${f.diasTranscurridos} días</span>`;
    }
    if (f.diasTranscurridos >= 16) {
        return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">🟡 ${f.diasTranscurridos} días</span>`;
    }
    return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">🟢 ${f.diasTranscurridos} días</span>`;
}

function getEstadoBadge(estado) {
    const map = {
        INGRESADO_PARTES: { label: "1. Of. de Partes", cls: "bg-blue-100 text-tome-navy" },
        DIGITACION_EGRESOS: { label: "2. Recepción Egresos", cls: "bg-indigo-100 text-indigo-900" },
        EN_ADQUISICIONES: { label: "3. En Adquisiciones", cls: "bg-amber-100 text-amber-900" },
        EN_FIRMA_EXTERNA: { label: "3b. Firma Externa", cls: "bg-purple-100 text-purple-900" },
        EN_PAGO_FINANZAS: { label: "4. En Finanzas (Pago)", cls: "bg-emerald-100 text-emerald-900" },
        DEVUELTO: { label: "❌ Devuelto", cls: "bg-red-100 text-red-800 font-extrabold" },
        PAGADO: { label: "✅ Pagado", cls: "bg-slate-800 text-white" }
    };
    const info = map[estado] || { label: estado, cls: "bg-slate-100 text-slate-800" };
    return `<span class="inline-block px-2.5 py-1 rounded-md text-xs font-bold ${info.cls}">${info.label}</span>`;
}

// ============================================================================
// NAVEGACIÓN ENTRE VISTAS Y SELECTOR DE PERFIL
// ============================================================================
const viewTitles = {
    dashboard: "Panel General de Control de Facturas",
    partes: "1. Oficina de Partes — Registro Inicial e ID_doc",
    egresos: "2. Recepción Finanzas (Egresos) — Digitación Base",
    adquisiciones: "3. Departamento de Adquisiciones — Expediente y V°B°",
    finanzas: "4. Departamento de Finanzas — Auditoría y Decretos de Pago",
    buscador: "Buscador de Trazabilidad para Proveedores"
};

function switchView(viewName) {
    document.querySelectorAll(".app-view").forEach(v => v.classList.add("hidden"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.remove("hidden");

    document.querySelectorAll(".nav-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    const titleEl = document.getElementById("view-title");
    if (titleEl && viewTitles[viewName]) {
        titleEl.textContent = viewTitles[viewName];
    }
    renderAll();
}

document.querySelectorAll(".nav-pill").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.getElementById("role-selector").addEventListener("change", (e) => {
    const roleMap = {
        ALL: "dashboard",
        PARTES: "partes",
        EGRESOS: "egresos",
        ADQUISICIONES: "adquisiciones",
        FINANZAS: "finanzas"
    };
    switchView(roleMap[e.target.value] || "dashboard");
});

// ============================================================================
// RENDERIZADO DE TABLAS Y KPIS
// ============================================================================
function renderKPIs() {
    const activas = facturas.filter(f => f.estado !== "PAGADO");
    const verdes = activas.filter(f => f.diasTranscurridos <= 15 && f.estado !== "DEVUELTO");
    const amarillas = activas.filter(f => f.diasTranscurridos >= 16 && f.diasTranscurridos <= 22 && f.estado !== "DEVUELTO");
    const rojas = activas.filter(f => f.diasTranscurridos >= 23 || f.estado === "DEVUELTO");

    document.getElementById("kpi-total").textContent = activas.length;
    document.getElementById("kpi-verde").textContent = verdes.length;
    document.getElementById("kpi-amarillo").textContent = amarillas.length;
    document.getElementById("kpi-rojo").textContent = rojas.length;

    document.getElementById("count-partes").textContent = facturas.filter(f => f.estado === "INGRESADO_PARTES").length;
    document.getElementById("count-egresos").textContent = facturas.filter(f => f.estado === "DIGITACION_EGRESOS").length;
    document.getElementById("count-adquisiciones").textContent = facturas.filter(f => ["EN_ADQUISICIONES", "EN_FIRMA_EXTERNA", "DEVUELTO"].includes(f.estado)).length;
    document.getElementById("count-finanzas").textContent = facturas.filter(f => f.estado === "EN_PAGO_FINANZAS").length;
}

function renderConsolidada() {
    const filtro = document.getElementById("filter-estado").value;
    const tbody = document.getElementById("tabla-consolidada-body");
    const lista = filtro === "TODOS" ? facturas : facturas.filter(f => f.estado === filtro);

    tbody.innerHTML = lista.map(f => `
        <tr class="hover:bg-blue-50/40 transition">
            <td class="py-3 px-4 font-mono font-bold text-tome-navy">${f.iddoc}</td>
            <td class="py-3 px-4">
                <div class="font-bold text-slate-800">${f.proveedor}</div>
                <div class="text-xs text-slate-500">${f.rut}</div>
            </td>
            <td class="py-3 px-4 font-semibold">${f.folio}</td>
            <td class="py-3 px-4 text-right font-bold text-slate-800">${formatCLP(f.valor)}</td>
            <td class="py-3 px-4">${getEstadoBadge(f.estado)}</td>
            <td class="py-3 px-4 text-center">${getSemaforoBadge(f)}</td>
            <td class="py-3 px-4 text-right">
                <button onclick="verTrazabilidad('${f.iddoc}')" class="text-xs font-bold text-tome-blue hover:underline">Ver ruta →</button>
            </td>
        </tr>
    `).join("");
}

function renderPartes() {
    const tbody = document.getElementById("tabla-partes-body");
    tbody.innerHTML = facturas.slice(0, 6).map(f => `
        <tr class="hover:bg-slate-50">
            <td class="py-3 px-4 font-mono font-bold text-tome-navy">${f.iddoc}</td>
            <td class="py-3 px-4 text-xs">${f.fechaIngreso}</td>
            <td class="py-3 px-4 font-semibold">${f.proveedor}</td>
            <td class="py-3 px-4">${f.folio}</td>
            <td class="py-3 px-4 text-right font-bold">${formatCLP(f.valor)}</td>
            <td class="py-3 px-4">${getEstadoBadge(f.estado)}</td>
        </tr>
    `).join("");
}

function renderEgresos() {
    const tbody = document.getElementById("tabla-egresos-body");
    const lista = facturas.filter(f => ["INGRESADO_PARTES", "DIGITACION_EGRESOS"].includes(f.estado));
    tbody.innerHTML = lista.length ? lista.map(f => `
        <tr class="hover:bg-slate-50">
            <td class="py-3 px-4 font-mono font-bold text-tome-navy">${f.iddoc}</td>
            <td class="py-3 px-4 text-xs">
                <div>Emisión: <strong>${f.fechaEmision}</strong></div>
                <div class="text-slate-500">Ingreso: ${f.fechaIngreso}</div>
            </td>
            <td class="py-3 px-4">
                <div class="font-bold">${f.proveedor}</div>
                <div class="text-xs text-slate-500">${f.rut}</div>
            </td>
            <td class="py-3 px-4 font-semibold">${f.folio}</td>
            <td class="py-3 px-4 text-xs text-slate-600 max-w-xs truncate">${f.glosa || "Pendiente glosa"}</td>
            <td class="py-3 px-4 text-right font-bold">${formatCLP(f.valor)}</td>
            <td class="py-3 px-4 text-right">
                <button onclick="avanzarAAdquisiciones(${f.id})" class="bg-tome-blue hover:bg-tome-navy text-white text-xs font-bold px-3 py-1.5 rounded-lg transition">
                    Derivar a Adq. →
                </button>
            </td>
        </tr>
    `).join("") : `<tr><td colspan="7" class="py-6 text-center text-xs text-slate-500">No hay facturas pendientes de digitación inicial.</td></tr>`;
}

function renderAdquisiciones() {
    const tbody = document.getElementById("tabla-adquisiciones-body");
    const lista = facturas.filter(f => ["EN_ADQUISICIONES", "EN_FIRMA_EXTERNA", "DEVUELTO"].includes(f.estado));
    tbody.innerHTML = lista.length ? lista.map(f => `
        <tr class="hover:bg-slate-50 ${f.estado === "DEVUELTO" ? "bg-red-50/40" : ""}">
            <td class="py-3 px-4 font-mono font-bold text-tome-navy">
                ${f.iddoc}
                ${f.estado === "DEVUELTO" ? `<div class="text-[10px] text-red-700 font-sans font-bold mt-0.5">⚠️ DEVUELTA</div>` : ""}
            </td>
            <td class="py-3 px-4">
                <div class="font-bold">${f.proveedor}</div>
                <div class="text-xs text-slate-500">Fact. ${f.folio} • ${formatCLP(f.valor)}</div>
                ${f.observacion ? `<div class="text-[11px] text-red-700 bg-red-100/80 px-2 py-1 rounded mt-1">Motivo: ${f.observacion}</div>` : ""}
            </td>
            <td class="py-3 px-4 text-xs">
                <div>O/C: <strong>${f.oc || "Sin asignar"}</strong></div>
                <div class="text-slate-500">${f.licitacion || "-"}</div>
            </td>
            <td class="py-3 px-4 text-xs font-semibold">${f.certRecepcion || "Pendiente"}</td>
            <td class="py-3 px-4 text-xs">${f.unidadVB || "En revisión interna"}</td>
            <td class="py-3 px-4 text-center">${getSemaforoBadge(f)}</td>
            <td class="py-3 px-4 text-right">
                <button onclick="abrirModalAdq(${f.id})" class="bg-tome-orange hover:bg-tome-orangeHover text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm transition">
                    Completar / Derivar
                </button>
            </td>
        </tr>
    `).join("") : `<tr><td colspan="7" class="py-6 text-center text-xs text-slate-500">No hay expedientes pendientes en Adquisiciones.</td></tr>`;
}

function renderFinanzas() {
    const tbody = document.getElementById("tabla-finanzas-body");
    const lista = facturas.filter(f => ["EN_PAGO_FINANZAS", "PAGADO"].includes(f.estado));
    tbody.innerHTML = lista.map(f => `
        <tr class="hover:bg-slate-50">
            <td class="py-3 px-4 font-mono font-bold text-tome-navy">${f.iddoc}</td>
            <td class="py-3 px-4">
                <div class="font-bold">${f.proveedor}</div>
                <div class="text-xs text-slate-500">${f.rut}</div>
            </td>
            <td class="py-3 px-4 text-xs">
                <div>Fact. <strong>${f.folio}</strong></div>
                <div class="text-slate-500">O/C: ${f.oc || "-"} | Cert: ${f.certRecepcion || "-"}</div>
            </td>
            <td class="py-3 px-4 text-right font-bold text-slate-800">${formatCLP(f.valor)}</td>
            <td class="py-3 px-4 text-xs">${f.fechaDerivacion}</td>
            <td class="py-3 px-4 text-center">${getSemaforoBadge(f)}</td>
            <td class="py-3 px-4 text-right">
                ${f.estado === "PAGADO"
                    ? `<span class="text-xs font-bold text-emerald-700">Decreto N° ${f.decreto} / Egr. ${f.egreso}</span>`
                    : `<div class="inline-flex gap-1.5">
                        <button onclick="abrirModalDevolver(${f.id})" class="bg-red-100 hover:bg-red-200 text-red-800 text-xs font-bold px-2.5 py-1.5 rounded-lg transition">Devolver</button>
                        <button onclick="abrirModalPago(${f.id})" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm transition">Pagar</button>
                       </div>`
                }
            </td>
        </tr>
    `).join("");
}

function renderBuscador(query = "") {
    const container = document.getElementById("provider-results-container");
    const q = query.trim().toLowerCase();
    const filtradas = !q ? facturas : facturas.filter(f =>
        f.proveedor.toLowerCase().includes(q) ||
        f.rut.toLowerCase().includes(q) ||
        f.folio.toLowerCase().includes(q) ||
        f.iddoc.toLowerCase().includes(q)
    );

    if (!filtradas.length) {
        container.innerHTML = `<div class="bg-white rounded-xl p-8 text-center border border-slate-200 text-sm text-slate-500">No se encontraron facturas para "<strong>${query}</strong>".</div>`;
        return;
    }

    container.innerHTML = filtradas.map(f => `
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                    <div class="flex items-center gap-2">
                        <span class="font-mono text-xs font-bold bg-tome-soft text-tome-navy px-2.5 py-0.5 rounded">ID_doc / Prov. ${f.iddoc}</span>
                        <h4 class="font-bold text-base text-tome-navy">${f.proveedor}</h4>
                        <span class="text-xs text-slate-500">(${f.rut})</span>
                    </div>
                    <p class="text-xs text-slate-600 mt-1">Factura N° <strong>${f.folio}</strong> • Monto: <strong>${formatCLP(f.valor)}</strong> • ${f.glosa}</p>
                </div>
                <div class="flex items-center gap-2">
                    ${getEstadoBadge(f.estado)}
                    ${getSemaforoBadge(f)}
                </div>
            </div>

            <!-- Línea de tiempo de trazabilidad -->
            <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                ${f.historial.map((h, i) => `
                    <div class="p-3 rounded-lg bg-slate-50 border border-slate-200 relative">
                        <div class="flex items-center justify-between text-[11px] font-bold text-tome-blue mb-1">
                            <span>Paso ${i + 1}: ${h.oficina}</span>
                            <span class="text-slate-400">${h.fecha}</span>
                        </div>
                        <p class="text-xs text-slate-700">${h.detalle}</p>
                    </div>
                `).join("")}
            </div>
        </div>
    `).join("");
}

function renderAll() {
    renderKPIs();
    renderConsolidada();
    renderPartes();
    renderEgresos();
    renderAdquisiciones();
    renderFinanzas();
    renderBuscador(document.getElementById("provider-search-input")?.value || "");
}

// ============================================================================
// ACCIONES Y FORMULARIOS INTERACTIVOS
// ============================================================================
document.getElementById("filter-estado").addEventListener("change", renderConsolidada);

// Global search bar
document.getElementById("global-search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("global-search-input").value;
    document.getElementById("provider-search-input").value = q;
    switchView("buscador");
    renderBuscador(q);
});

document.getElementById("btn-provider-search").addEventListener("click", () => {
    renderBuscador(document.getElementById("provider-search-input").value);
});

document.querySelectorAll(".quick-filter").forEach(btn => {
    btn.addEventListener("click", () => {
        const q = btn.dataset.q;
        document.getElementById("provider-search-input").value = q;
        renderBuscador(q);
    });
});

window.verTrazabilidad = (iddoc) => {
    document.getElementById("provider-search-input").value = iddoc;
    switchView("buscador");
    renderBuscador(iddoc);
};

// Form Oficina de Partes
document.getElementById("form-partes").addEventListener("submit", (e) => {
    e.preventDefault();
    const iddoc = document.getElementById("partes-iddoc").value.trim();
    const fecha = document.getElementById("partes-fecha").value;
    const rut = document.getElementById("partes-rut").value.trim();
    const proveedor = document.getElementById("partes-proveedor").value.trim().toUpperCase();
    const folio = document.getElementById("partes-folio").value.trim();
    const valor = Number(document.getElementById("partes-valor").value);
    const canal = document.getElementById("partes-canal").value;

    facturas.unshift({
        id: Date.now(),
        iddoc,
        rut,
        proveedor,
        folio,
        valor,
        fechaEmision: fecha,
        fechaIngreso: fecha,
        diasTranscurridos: 0,
        glosa: "INGRESADO POR " + canal.toUpperCase(),
        oc: "",
        licitacion: "",
        certRecepcion: "",
        memo: "",
        unidadVB: "",
        estado: "DIGITACION_EGRESOS",
        fechaDerivacion: fecha,
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "01/12/2026", oficina: "Oficina de Partes", detalle: `Ingreso (${canal}) — Asignado ID_doc ${iddoc}` }
        ]
    });

    // Incrementar correlativo sugerido
    if (!isNaN(Number(iddoc))) {
        document.getElementById("partes-iddoc").value = Number(iddoc) + 1;
    }
    e.target.reset();
    document.getElementById("partes-fecha").value = "2026-12-01";
    renderAll();
    alert(`Factura registrada con ID_doc ${iddoc} y derivada a Recepción Egresos.`);
});

// Avanzar desde Egresos a Adquisiciones
window.avanzarAAdquisiciones = (id) => {
    const f = facturas.find(x => x.id === id);
    if (!f) return;
    f.estado = "EN_ADQUISICIONES";
    f.historial.push({
        fecha: "01/12/2026",
        oficina: "Recepción Egresos",
        detalle: "Digitación tributaria base completada; derivada a Adquisiciones"
    });
    renderAll();
};

document.getElementById("btn-derivar-lote-adq").addEventListener("click", () => {
    let count = 0;
    facturas.forEach(f => {
        if (["INGRESADO_PARTES", "DIGITACION_EGRESOS"].includes(f.estado)) {
            f.estado = "EN_ADQUISICIONES";
            f.historial.push({
                fecha: "01/12/2026",
                oficina: "Recepción Egresos",
                detalle: "Derivación en lote hacia Departamento de Adquisiciones"
            });
            count++;
        }
    });
    renderAll();
    alert(count ? `Se derivaron ${count} factura(s) en lote a Adquisiciones.` : "No hay facturas pendientes en esta bandeja.");
});

// Modales helpers
function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.add("hidden"));
}
document.querySelectorAll(".close-modal").forEach(btn => btn.addEventListener("click", closeAllModals));

// Modal Adquisiciones
window.abrirModalAdq = (id) => {
    const f = facturas.find(x => x.id === id);
    if (!f) return;
    document.getElementById("adq-doc-id").value = f.id;
    document.getElementById("adq-doc-resumen").textContent = `ID_doc ${f.iddoc} — ${f.proveedor} (Fact. ${f.folio} • ${formatCLP(f.valor)})`;
    document.getElementById("adq-oc").value = f.oc;
    document.getElementById("adq-licitacion").value = f.licitacion;
    document.getElementById("adq-recepcion").value = f.certRecepcion;
    document.getElementById("adq-memo").value = f.memo;
    document.getElementById("modal-adquisiciones").classList.remove("hidden");
};

document.getElementById("form-modal-adq").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = Number(document.getElementById("adq-doc-id").value);
    const f = facturas.find(x => x.id === id);
    if (!f) return;

    f.oc = document.getElementById("adq-oc").value.trim();
    f.licitacion = document.getElementById("adq-licitacion").value.trim();
    f.certRecepcion = document.getElementById("adq-recepcion").value.trim();
    f.memo = document.getElementById("adq-memo").value.trim();
    f.observacion = "";

    const dest = document.getElementById("adq-destino").value;
    if (dest === "FINANZAS") {
        f.estado = "EN_PAGO_FINANZAS";
        f.unidadVB = "V°B° Completo";
        f.fechaDerivacion = "2026-12-01";
        f.historial.push({
            fecha: "01/12/2026",
            oficina: "Adquisiciones",
            detalle: `Expediente completo (O/C ${f.oc}, Cert. ${f.certRecepcion}) derivado a Finanzas para pago`
        });
    } else {
        f.estado = "EN_FIRMA_EXTERNA";
        f.unidadVB = `${dest} (Enviado 01/12)`;
        f.historial.push({
            fecha: "01/12/2026",
            oficina: "Adquisiciones",
            detalle: `Enviado a firma/recepción conforme en unidad: ${dest}`
        });
    }
    closeAllModals();
    renderAll();
});

// Modal Devolver (Finanzas)
window.abrirModalDevolver = (id) => {
    const f = facturas.find(x => x.id === id);
    if (!f) return;
    document.getElementById("dev-doc-id").value = f.id;
    document.getElementById("dev-doc-resumen").textContent = `ID_doc ${f.iddoc} — ${f.proveedor} (Fact. ${f.folio})`;
    document.getElementById("dev-observacion").value = document.getElementById("dev-motivo-select").value;
    document.getElementById("modal-devolucion").classList.remove("hidden");
};

document.getElementById("dev-motivo-select").addEventListener("change", (e) => {
    if (e.target.value !== "Otro") {
        document.getElementById("dev-observacion").value = e.target.value;
    } else {
        document.getElementById("dev-observacion").value = "";
    }
});

document.getElementById("form-modal-devolver").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = Number(document.getElementById("dev-doc-id").value);
    const f = facturas.find(x => x.id === id);
    if (!f) return;

    const obs = document.getElementById("dev-observacion").value.trim();
    f.estado = "DEVUELTO";
    f.observacion = obs;
    f.historial.push({
        fecha: "01/12/2026",
        oficina: "Depto. Finanzas",
        detalle: `DEVUELTO A ADQUISICIONES: ${obs}`
    });
    closeAllModals();
    renderAll();
});

// Modal Pagar (Finanzas)
window.abrirModalPago = (id) => {
    const f = facturas.find(x => x.id === id);
    if (!f) return;
    document.getElementById("pago-doc-id").value = f.id;
    document.getElementById("pago-doc-resumen").textContent = `ID_doc ${f.iddoc} — ${f.proveedor} • ${formatCLP(f.valor)}`;
    document.getElementById("modal-pago").classList.remove("hidden");
};

document.getElementById("form-modal-pago").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = Number(document.getElementById("pago-doc-id").value);
    const f = facturas.find(x => x.id === id);
    if (!f) return;

    f.decreto = document.getElementById("pago-decreto").value.trim();
    f.egreso = document.getElementById("pago-egreso").value.trim();
    f.estado = "PAGADO";
    f.historial.push({
        fecha: "01/12/2026",
        oficina: "Depto. Finanzas",
        detalle: `PAGADO — Decreto N° ${f.decreto} / Egreso N° ${f.egreso} (Reloj detenido)`
    });
    closeAllModals();
    renderAll();
});

// Modal SII
document.getElementById("btn-open-sii-modal").addEventListener("click", () => {
    document.getElementById("modal-sii").classList.remove("hidden");
});

// Inicializar vista al cargar
document.addEventListener("DOMContentLoaded", renderAll);