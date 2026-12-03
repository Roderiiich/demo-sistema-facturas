let facturas = [
    {
        id: 1,
        iddoc: "1448889",
        canal: "Correo Facturas DAF",
        rut: "76.518.830-K",
        proveedor: "SOCIEDAD CONSTRUCTORA NAHUEN",
        folio: "Fact. 1345",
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
            { fecha: "17/11/2026", oficina: "Oficina de Ingresos", detalle: "Ingreso documento, asignación Providencia N° 1448889 y digitación base" },
            { fecha: "24/11/2026", oficina: "Adquisiciones", detalle: "Adjunta O/C 1050, Cert. Recepción 62750 y V°B° DOM" },
            { fecha: "26/11/2026", oficina: "Finanzas y Pagos", detalle: "En cola de pago para emisión de Decreto" }
        ]
    },
    {
        id: 2,
        iddoc: "1457402",
        canal: "Correo Facturas DAF",
        rut: "76.197.474-2",
        proveedor: "TORNERIA ALEX LEIVA EIRL",
        folio: "Fact. 804",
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
            { fecha: "12/11/2026", oficina: "Oficina de Ingresos", detalle: "Ingreso documento, asignación Providencia N° 1457402 y traspaso a Adquisiciones" },
            { fecha: "25/11/2026", oficina: "Adquisiciones", detalle: "Enviada a Dirección de Operaciones para firma recepción conforme" }
        ]
    },
    {
        id: 3,
        iddoc: "6284",
        canal: "Mesón Oficina de Partes",
        rut: "76.033.306-9",
        proveedor: "CONSTRUCTORA SAN MARCO LTDA",
        folio: "Fact. 101",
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
            { fecha: "05/11/2026", oficina: "Oficina de Ingresos", detalle: "Ingreso documento Providencia N° 6284 y egreso a Adquisiciones" },
            { fecha: "18/11/2026", oficina: "Adquisiciones", detalle: "Derivada a Finanzas con O/C 740" },
            { fecha: "28/11/2026", oficina: "Finanzas y Pagos", detalle: "DEVUELTO: Falta timbre y firma original de Recepción Conforme del ITO de la DOM." }
        ]
    },
    {
        id: 4,
        iddoc: "1456852",
        canal: "Derivado Unidad Técnica",
        rut: "5.931.492-0",
        proveedor: "FERNANDO PEREZ RODRIGUEZ",
        folio: "Bol. Hon. 48",
        valor: 2018750,
        fechaEmision: "2026-11-24",
        fechaIngreso: "2026-11-25",
        diasTranscurridos: 6,
        glosa: "ARRIENDO INMUEBLE BIBLIOTECA MUNICIPAL NOVIEMBRE 2026",
        oc: "1107",
        licitacion: "CONTRATO ARRIENDO",
        certRecepcion: "62910",
        memo: "D-956",
        unidadVB: "DIDECO",
        estado: "EN_ADQUISICIONES",
        fechaDerivacion: "2026-11-26",
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "25/11/2026", oficina: "Oficina de Ingresos", detalle: "Ingreso documento Providencia N° 1456852, digitación y egreso a Adquisiciones" }
        ]
    },
    {
        id: 5,
        iddoc: "1457408",
        canal: "Correo Facturas DAF",
        rut: "90.299.000-3",
        proveedor: "TELSUR S.A.",
        folio: "Fact. 13480504",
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
        estado: "EN_INGRESOS",
        fechaDerivacion: "2026-11-30",
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "30/11/2026", oficina: "Oficina de Ingresos", detalle: "Ingreso electrónico y asignación ID 1457408 (Pendiente traspaso a Adquisiciones)" }
        ]
    },
    {
        id: 6,
        iddoc: "6377",
        canal: "Mesón Oficina de Partes",
        rut: "76.465.237-1",
        proveedor: "MULTICOMERCIAL CHILLAN LTDA",
        folio: "Fact. 7709",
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
            { fecha: "03/11/2026", oficina: "Oficina de Ingresos", detalle: "Ingreso Providencia N° 6377 y egreso a Adquisiciones" },
            { fecha: "10/11/2026", oficina: "Adquisiciones", detalle: "Expediente completo derivado a Finanzas" },
            { fecha: "15/11/2026", oficina: "Finanzas y Pagos", detalle: "PAGADO — Decreto N° 2858 / Egreso N° 4410 (Reloj detenido en 12 días)" }
        ]
    },
    {
        id: 7,
        iddoc: "1457411",
        canal: "Mesón Oficina de Partes",
        rut: "77.342.190-5",
        proveedor: "COMERCIAL Y FERRETERIA BIOBIO SPA",
        folio: "Fact. 4512",
        valor: 1890400,
        fechaEmision: "2026-11-29",
        fechaIngreso: "2026-12-01",
        diasTranscurridos: 0,
        glosa: "SUMINISTRO PINTURAS Y INSUMOS SEÑALETICA VIAL",
        oc: "",
        licitacion: "",
        certRecepcion: "",
        memo: "",
        unidadVB: "",
        estado: "EN_INGRESOS",
        fechaDerivacion: "2026-12-01",
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "01/12/2026", oficina: "Oficina de Ingresos", detalle: "Recepción en mesón físico y digitación inicial" }
        ]
    },
    {
        id: 8,
        iddoc: "1457412",
        canal: "Derivado Unidad Técnica",
        rut: "14.892.310-7",
        proveedor: "MARIA CAROLINA SOTO VALENZUELA",
        folio: "Bol. Hon. 112",
        valor: 950000,
        fechaEmision: "2026-11-30",
        fechaIngreso: "2026-12-01",
        diasTranscurridos: 0,
        glosa: "ASESORIA TECNICA PROGRAMA FOMENTO PRODUCTIVO",
        oc: "",
        licitacion: "",
        certRecepcion: "",
        memo: "",
        unidadVB: "",
        estado: "EN_INGRESOS",
        fechaDerivacion: "2026-12-01",
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "01/12/2026", oficina: "Oficina de Ingresos", detalle: "Ingreso boleta electrónica derivada por DIDECO" }
        ]
    },
    {
        id: 9,
        iddoc: "1456990",
        canal: "Correo Facturas DAF",
        rut: "76.881.204-8",
        proveedor: "IMPRENTA Y DISEÑO DEL SUR LTDA",
        folio: "Fact. 3290",
        valor: 1340000,
        fechaEmision: "2026-11-21",
        fechaIngreso: "2026-11-23",
        diasTranscurridos: 8,
        glosa: "IMPRESION DIPTICOS Y SEÑALETICA TEMPORADA ESTIVAL",
        oc: "1142",
        licitacion: "2656-88-CM26",
        certRecepcion: "62880",
        memo: "1120",
        unidadVB: "JEFATURA (En revisión)",
        estado: "EN_ADQUISICIONES",
        fechaDerivacion: "2026-11-27",
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "23/11/2026", oficina: "Oficina de Ingresos", detalle: "Ingreso electrónico y traspaso inmediato a Adquisiciones" },
            { fecha: "27/11/2026", oficina: "Adquisiciones", detalle: "Asociada O/C 1142 y Certificado de Recepción" }
        ]
    },
    {
        id: 10,
        iddoc: "1455120",
        canal: "Correo Facturas DAF",
        rut: "96.540.110-2",
        proveedor: "SERVICIOS INFORMATICOS AUSTRAL S.A.",
        folio: "Fact. 9821",
        valor: 3650000,
        fechaEmision: "2026-11-11",
        fechaIngreso: "2026-11-13",
        diasTranscurridos: 18,
        glosa: "RENOVACION LICENCIAS SOFTWARE Y SOPORTE SERVIDORES",
        oc: "994",
        licitacion: "2656-19-LE26",
        certRecepcion: "62410",
        memo: "4098",
        unidadVB: "JEFATURA DAF (Firmado)",
        estado: "EN_PAGO_FINANZAS",
        fechaDerivacion: "2026-11-28",
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "13/11/2026", oficina: "Oficina de Ingresos", detalle: "Ingreso y registro Providencia N° 1455120" },
            { fecha: "28/11/2026", oficina: "Adquisiciones", detalle: "Expediente visado derivado a Finanzas para decreto" }
        ]
    },
    {
        id: 11,
        iddoc: "6190",
        canal: "Mesón Oficina de Partes",
        rut: "76.112.904-1",
        proveedor: "DISTRIBUIDORA DE COMBUSTIBLES COSTA SUR",
        folio: "Fact. 19402",
        valor: 6420800,
        fechaEmision: "2026-10-28",
        fechaIngreso: "2026-10-30",
        diasTranscurridos: 15,
        glosa: "SUMINISTRO PETROLEO DIESEL FLOTA CAMIONES ASEO",
        oc: "812",
        licitacion: "2656-05-LP25",
        certRecepcion: "49810",
        memo: "1940",
        unidadVB: "OPERACIONES (Conforme)",
        estado: "PAGADO",
        fechaDerivacion: "2026-11-14",
        decreto: "2841",
        egreso: "4389",
        observacion: "",
        historial: [
            { fecha: "30/10/2026", oficina: "Oficina de Ingresos", detalle: "Ingreso factura combustible flota municipal" },
            { fecha: "08/11/2026", oficina: "Adquisiciones", detalle: "Validación guías de despacho y O/C 812" },
            { fecha: "14/11/2026", oficina: "Finanzas y Pagos", detalle: "PAGADO — Decreto N° 2841 / Egreso N° 4389" }
        ]
    }
];

const formatCLP = (num) => "$" + Number(num || 0).toLocaleString("es-CL");

function getSemaforoBadge(f) {
    if (f.estado === "PAGADO") {
        return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-slate-200 text-slate-800 border border-slate-300 whitespace-nowrap">🛑 ${f.diasTranscurridos}d (Pagado)</span>`;
    }
    if (f.diasTranscurridos >= 23 || f.estado === "DEVUELTO") {
        return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-red-100 text-red-900 border border-red-300 whitespace-nowrap">🔴 ${f.diasTranscurridos} días</span>`;
    }
    if (f.diasTranscurridos >= 16) {
        return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-300 whitespace-nowrap">🟡 ${f.diasTranscurridos} días</span>`;
    }
    return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300 whitespace-nowrap">🟢 ${f.diasTranscurridos} días</span>`;
}

function getEstadoBadge(estado) {
    const map = {
        EN_INGRESOS: { label: "Oficina de Ingresos", cls: "bg-blue-100 text-tome-navy border border-blue-200" },
        EN_ADQUISICIONES: { label: "En Adquisiciones", cls: "bg-amber-100 text-amber-950 border border-amber-200" },
        EN_FIRMA_EXTERNA: { label: "En Firma Externa", cls: "bg-purple-100 text-purple-950 border border-purple-200" },
        EN_PAGO_FINANZAS: { label: "En Finanzas (Pago)", cls: "bg-emerald-100 text-emerald-950 border border-emerald-200" },
        DEVUELTO: { label: "Devuelto", cls: "bg-red-100 text-red-900 border border-red-300 font-extrabold" },
        PAGADO: { label: "Pagado", cls: "bg-slate-800 text-white" }
    };
    const info = map[estado] || { label: estado, cls: "bg-slate-100 text-slate-900" };
    return `<span class="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold whitespace-nowrap ${info.cls}">${info.label}</span>`;
}

const viewTitles = {
    dashboard: "Panel General de Control de Facturas y Boletas",
    ingresos: "Oficina de Ingresos — Registro y Traspaso",
    adquisiciones: "Departamento de Adquisiciones — Expedientes y V°B°",
    finanzas: "Finanzas y Pagos — Auditoría y Decretos",
    buscador: "Consulta de Trazabilidad para Proveedores"
};

function switchView(viewName) {
    document.querySelectorAll(".app-view").forEach(v => v.classList.add("hidden"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.remove("hidden");

    document.querySelectorAll(".nav-pill").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    const selector = document.getElementById("role-selector");
    if (selector) selector.value = viewName;

    const titleEl = document.getElementById("view-title");
    if (titleEl && viewTitles[viewName]) {
        titleEl.textContent = viewTitles[viewName];
    }
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderKPIs() {
    const activas = facturas.filter(f => f.estado !== "PAGADO");
    const verdes = activas.filter(f => f.diasTranscurridos <= 15 && f.estado !== "DEVUELTO");
    const amarillas = activas.filter(f => f.diasTranscurridos >= 16 && f.diasTranscurridos <= 22 && f.estado !== "DEVUELTO");
    const rojas = activas.filter(f => f.diasTranscurridos >= 23 || f.estado === "DEVUELTO");

    document.getElementById("kpi-total").textContent = activas.length;
    document.getElementById("kpi-verde").textContent = verdes.length;
    document.getElementById("kpi-amarillo").textContent = amarillas.length;
    document.getElementById("kpi-rojo").textContent = rojas.length;
}

// =====================================================================
// RENDER CONSOLIDADA (DASHBOARD) CON FILTROS
// =====================================================================
function renderConsolidada() {
    const q = (document.getElementById("dash-search")?.value || "").trim().toLowerCase();
    const filtroEstado = document.getElementById("filter-estado").value;
    const filtroSem = document.getElementById("filter-semaforo").value;
    const tbody = document.getElementById("tabla-consolidada-body");

    const lista = facturas.filter(f => {
        const matchText = !q ||
            f.iddoc.toLowerCase().includes(q) ||
            f.rut.toLowerCase().includes(q) ||
            f.proveedor.toLowerCase().includes(q) ||
            f.folio.toLowerCase().includes(q);

        const matchEstado = filtroEstado === "TODOS" || f.estado === filtroEstado;

        let matchSem = true;
        if (filtroSem === "VERDE") matchSem = f.estado !== "PAGADO" && f.estado !== "DEVUELTO" && f.diasTranscurridos <= 15;
        if (filtroSem === "AMARILLO") matchSem = f.estado !== "PAGADO" && f.estado !== "DEVUELTO" && f.diasTranscurridos >= 16 && f.diasTranscurridos <= 22;
        if (filtroSem === "ROJO") matchSem = f.estado !== "PAGADO" && (f.diasTranscurridos >= 23 || f.estado === "DEVUELTO");
        if (filtroSem === "PAGADO") matchSem = f.estado === "PAGADO";

        return matchText && matchEstado && matchSem;
    });

    tbody.innerHTML = lista.length ? lista.map(f => `
        <tr class="hover:bg-blue-50/60 transition">
            <td class="py-3.5 px-4 font-mono font-bold text-tome-navy text-sm whitespace-nowrap">${f.iddoc}</td>
            <td class="py-3.5 px-4">
                <div class="font-bold text-slate-900 text-sm">${f.proveedor}</div>
                <div class="text-xs text-slate-600 font-medium">${f.rut}</div>
            </td>
            <td class="py-3.5 px-4 font-semibold text-slate-800 whitespace-nowrap">${f.folio}</td>
            <td class="py-3.5 px-4 text-right font-extrabold text-slate-900 whitespace-nowrap">${formatCLP(f.valor)}</td>
            <td class="py-3.5 px-4">${getEstadoBadge(f.estado)}</td>
            <td class="py-3.5 px-4 text-center">${getSemaforoBadge(f)}</td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap">
                <button type="button" onclick="verTrazabilidad('${f.iddoc}')" class="text-sm font-bold text-tome-blue hover:underline">Ver ruta →</button>
            </td>
        </tr>
    `).join("") : `<tr><td colspan="7" class="py-8 text-center text-sm text-slate-600 font-medium">No se encontraron documentos con los filtros seleccionados.</td></tr>`;
}

function resetFiltrosDashboard() {
    document.getElementById("dash-search").value = "";
    document.getElementById("filter-estado").value = "TODOS";
    document.getElementById("filter-semaforo").value = "TODOS";
    renderConsolidada();
}

// =====================================================================
// RENDER OFICINA DE INGRESOS CON FILTROS (GRILLA COMPACTA SIN CORTES)
// =====================================================================
function renderIngresos() {
    const tbody = document.getElementById("tabla-ingresos-body");
    const q = (document.getElementById("ing-filter-search")?.value || "").trim().toLowerCase();
    const est = document.getElementById("ing-filter-estado")?.value || "TODOS";
    const canal = document.getElementById("ing-filter-canal")?.value || "TODOS";

    const lista = facturas.filter(f => {
        const matchText = !q ||
            f.iddoc.toLowerCase().includes(q) ||
            f.rut.toLowerCase().includes(q) ||
            f.proveedor.toLowerCase().includes(q) ||
            f.folio.toLowerCase().includes(q) ||
            (f.glosa || "").toLowerCase().includes(q);

        let matchEstado = true;
        if (est === "PENDIENTES") matchEstado = f.estado === "EN_INGRESOS";
        if (est === "DERIVADAS") matchEstado = f.estado !== "EN_INGRESOS";

        const matchCanal = canal === "TODOS" || f.canal === canal;

        return matchText && matchEstado && matchCanal;
    });

    tbody.innerHTML = lista.length ? lista.map(f => `
        <tr class="hover:bg-slate-50">
            <td class="py-3 px-3 align-top">
                <div class="font-mono font-bold text-tome-navy text-xs whitespace-nowrap">${f.iddoc}</div>
                <div class="text-[11px] text-slate-600 font-medium leading-tight mt-0.5">${f.canal || "Correo Facturas DAF"}</div>
            </td>
            <td class="py-3 px-3 align-top text-[11px] text-slate-800 whitespace-nowrap">
                <div>Emisión: <strong>${f.fechaEmision}</strong></div>
                <div class="text-slate-600 mt-0.5">Ingreso: ${f.fechaIngreso}</div>
            </td>
            <td class="py-3 px-3 align-top">
                <div class="font-bold text-slate-900 leading-snug">${f.proveedor}</div>
                <div class="text-[11px] text-slate-600 font-medium mt-0.5 whitespace-nowrap">${f.rut}</div>
            </td>
            <td class="py-3 px-3 align-top">
                <div class="font-bold text-slate-900 whitespace-nowrap">${f.folio}</div>
                <div class="text-[11px] text-slate-600 max-w-[175px] truncate mt-0.5" title="${f.glosa}">${f.glosa || "-"}</div>
            </td>
            <td class="py-3 px-3 align-top text-right font-extrabold text-slate-900 whitespace-nowrap">${formatCLP(f.valor)}</td>
            <td class="py-3 px-3 align-top text-right whitespace-nowrap">
                ${f.estado === "EN_INGRESOS"
                    ? `<button type="button" onclick="avanzarAAdquisiciones(${f.id})" class="bg-tome-blue hover:bg-tome-navy text-white text-[11px] font-bold px-3 py-1.5 rounded-lg transition shadow-sm whitespace-nowrap">
                        Egresar a Adq. →
                       </button>`
                    : getEstadoBadge(f.estado)
                }
            </td>
        </tr>
    `).join("") : `<tr><td colspan="6" class="py-8 text-center text-sm text-slate-600 font-medium">No hay registros en Oficina de Ingresos para este filtro.</td></tr>`;
}

// =====================================================================
// RENDER ADQUISICIONES CON FILTROS
// =====================================================================
function renderAdquisiciones() {
    const tbody = document.getElementById("tabla-adquisiciones-body");
    const q = (document.getElementById("adq-filter-search")?.value || "").trim().toLowerCase();
    const est = document.getElementById("adq-filter-estado")?.value || "TODOS";
    const unidad = document.getElementById("adq-filter-unidad")?.value || "TODAS";

    const base = facturas.filter(f => ["EN_ADQUISICIONES", "EN_FIRMA_EXTERNA", "DEVUELTO"].includes(f.estado));
    const lista = base.filter(f => {
        const matchText = !q ||
            f.iddoc.toLowerCase().includes(q) ||
            f.proveedor.toLowerCase().includes(q) ||
            f.rut.toLowerCase().includes(q) ||
            f.folio.toLowerCase().includes(q) ||
            (f.oc || "").toLowerCase().includes(q);

        const matchEstado = est === "TODOS" || f.estado === est;
        const matchUnidad = unidad === "TODAS" || (f.unidadVB || "").toUpperCase().includes(unidad);

        return matchText && matchEstado && matchUnidad;
    });

    tbody.innerHTML = lista.length ? lista.map(f => `
        <tr class="hover:bg-slate-50 ${f.estado === "DEVUELTO" ? "bg-red-50/60" : ""}">
            <td class="py-3.5 px-4 font-mono font-bold text-tome-navy whitespace-nowrap">
                ${f.iddoc}
                ${f.estado === "DEVUELTO" ? `<div class="text-xs text-red-800 font-sans font-extrabold mt-0.5">DEVUELTA</div>` : ""}
            </td>
            <td class="py-3.5 px-4">
                <div class="font-bold text-slate-900">${f.proveedor}</div>
                <div class="text-xs text-slate-700 font-medium">${f.folio} • ${formatCLP(f.valor)}</div>
                ${f.observacion ? `<div class="text-xs text-red-900 font-semibold bg-red-100 px-2.5 py-1 rounded mt-1.5 border border-red-200">Motivo: ${f.observacion}</div>` : ""}
            </td>
            <td class="py-3.5 px-4 text-xs text-slate-800 whitespace-nowrap">
                <div>O/C: <strong>${f.oc || "Sin asignar"}</strong></div>
                <div class="text-slate-600">${f.licitacion || "-"}</div>
            </td>
            <td class="py-3.5 px-4 text-xs font-bold text-slate-800 whitespace-nowrap">${f.certRecepcion || "Pendiente"}</td>
            <td class="py-3.5 px-4 text-xs font-medium text-slate-800">${f.unidadVB || "En revisión interna"}</td>
            <td class="py-3.5 px-4 text-center">${getSemaforoBadge(f)}</td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap">
                <button type="button" onclick="abrirModalAdq(${f.id})" class="bg-tome-orange hover:bg-tome-orangeHover text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow-sm transition">
                    Completar / Derivar
                </button>
            </td>
        </tr>
    `).join("") : `<tr><td colspan="7" class="py-8 text-center text-sm text-slate-600 font-medium">No hay expedientes en Adquisiciones que coincidan con el filtro.</td></tr>`;
}

function resetFiltrosAdq() {
    document.getElementById("adq-filter-search").value = "";
    document.getElementById("adq-filter-estado").value = "TODOS";
    document.getElementById("adq-filter-unidad").value = "TODAS";
    renderAdquisiciones();
}

// =====================================================================
// RENDER FINANZAS CON FILTROS
// =====================================================================
function renderFinanzas() {
    const tbody = document.getElementById("tabla-finanzas-body");
    const q = (document.getElementById("fin-filter-search")?.value || "").trim().toLowerCase();
    const est = document.getElementById("fin-filter-estado")?.value || "TODOS";
    const urg = document.getElementById("fin-filter-urgencia")?.value || "TODAS";

    const base = facturas.filter(f => ["EN_PAGO_FINANZAS", "PAGADO"].includes(f.estado));
    const lista = base.filter(f => {
        const matchText = !q ||
            f.iddoc.toLowerCase().includes(q) ||
            f.proveedor.toLowerCase().includes(q) ||
            f.rut.toLowerCase().includes(q) ||
            f.folio.toLowerCase().includes(q) ||
            (f.decreto || "").toLowerCase().includes(q) ||
            (f.egreso || "").toLowerCase().includes(q);

        const matchEstado = est === "TODOS" || f.estado === est;

        let matchUrg = true;
        if (urg === "URGENTE") matchUrg = f.estado !== "PAGADO" && f.diasTranscurridos >= 16;
        if (urg === "NORMAL") matchUrg = f.estado !== "PAGADO" && f.diasTranscurridos <= 15;

        return matchText && matchEstado && matchUrg;
    });

    tbody.innerHTML = lista.length ? lista.map(f => `
        <tr class="hover:bg-slate-50">
            <td class="py-3.5 px-4 font-mono font-bold text-tome-navy whitespace-nowrap">${f.iddoc}</td>
            <td class="py-3.5 px-4">
                <div class="font-bold text-slate-900">${f.proveedor}</div>
                <div class="text-xs text-slate-600 font-medium">${f.rut}</div>
            </td>
            <td class="py-3.5 px-4 text-xs text-slate-800 whitespace-nowrap">
                <div><strong>${f.folio}</strong></div>
                <div class="text-slate-600">O/C: ${f.oc || "-"} | Cert: ${f.certRecepcion || "-"}</div>
            </td>
            <td class="py-3.5 px-4 text-right font-extrabold text-slate-900 whitespace-nowrap">${formatCLP(f.valor)}</td>
            <td class="py-3.5 px-4 text-xs font-semibold text-slate-800 whitespace-nowrap">${f.fechaDerivacion}</td>
            <td class="py-3.5 px-4 text-center">${getSemaforoBadge(f)}</td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap">
                ${f.estado === "PAGADO"
                    ? `<span class="text-xs font-extrabold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">Decreto N° ${f.decreto} / Egr. ${f.egreso}</span>`
                    : `<div class="inline-flex gap-2">
                        <button type="button" onclick="abrirModalDevolver(${f.id})" class="bg-red-100 hover:bg-red-200 text-red-900 text-xs font-bold px-3 py-1.5 rounded-lg transition">Devolver</button>
                        <button type="button" onclick="abrirModalPago(${f.id})" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-sm transition">Pagar</button>
                       </div>`
                }
            </td>
        </tr>
    `).join("") : `<tr><td colspan="7" class="py-8 text-center text-sm text-slate-600 font-medium">No hay registros en Finanzas que coincidan con el filtro.</td></tr>`;
}

function resetFiltrosFin() {
    document.getElementById("fin-filter-search").value = "";
    document.getElementById("fin-filter-estado").value = "TODOS";
    document.getElementById("fin-filter-urgencia").value = "TODAS";
    renderFinanzas();
}

// =====================================================================
// RENDER BUSCADOR PROVEEDORES
// =====================================================================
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
        container.innerHTML = `<div class="bg-white rounded-xl p-8 text-center border border-slate-200 text-base text-slate-600">No se encontraron documentos para "<strong>${query}</strong>".</div>`;
        return;
    }

    container.innerHTML = filtradas.map(f => `
        <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-2 pb-4 border-b border-slate-200">
                <div>
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="font-mono text-xs font-extrabold bg-tome-soft text-tome-navy px-3 py-1 rounded border border-blue-200">ID / Prov. ${f.iddoc}</span>
                        <h4 class="font-bold text-lg text-tome-navy">${f.proveedor}</h4>
                        <span class="text-sm text-slate-600 font-medium">(${f.rut})</span>
                    </div>
                    <p class="text-sm text-slate-700 mt-1.5">Documento: <strong>${f.folio}</strong> • Monto: <strong>${formatCLP(f.valor)}</strong> • ${f.glosa}</p>
                </div>
                <div class="flex items-center gap-2">
                    ${getEstadoBadge(f.estado)}
                    ${getSemaforoBadge(f)}
                </div>
            </div>

            <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                ${f.historial.map(h => `
                    <div class="p-3.5 rounded-lg bg-slate-50 border border-slate-200 relative">
                        <div class="flex items-center justify-between text-xs font-extrabold text-tome-blue mb-1">
                            <span>${h.oficina}</span>
                            <span class="text-slate-600 font-semibold">${h.fecha}</span>
                        </div>
                        <p class="text-sm text-slate-800">${h.detalle}</p>
                    </div>
                `).join("")}
            </div>
        </div>
    `).join("");
}

function renderAll() {
    renderKPIs();
    renderConsolidada();
    renderIngresos();
    renderAdquisiciones();
    renderFinanzas();
    renderBuscador(document.getElementById("provider-search-input")?.value || "");
}

document.getElementById("global-search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("global-search-input").value;
    document.getElementById("provider-search-input").value = q;
    switchView("buscador");
    renderBuscador(q);
});

function filtroRapido(q) {
    document.getElementById("provider-search-input").value = q;
    renderBuscador(q);
}

function verTrazabilidad(iddoc) {
    document.getElementById("provider-search-input").value = iddoc;
    switchView("buscador");
    renderBuscador(iddoc);
}

// =====================================================================
// ACCIONES OFICINA DE INGRESOS
// =====================================================================
function crearRegistroIngreso(enviarDirectoAdq) {
    const iddoc = document.getElementById("ing-iddoc").value.trim();
    const canal = document.getElementById("ing-canal").value;
    const fechaEmision = document.getElementById("ing-fecha-emision").value;
    const fechaIngreso = document.getElementById("ing-fecha-ingreso").value;
    const rut = document.getElementById("ing-rut").value.trim();
    const proveedor = document.getElementById("ing-proveedor").value.trim().toUpperCase();
    const folio = document.getElementById("ing-folio").value.trim();
    const valor = Number(document.getElementById("ing-valor").value);
    const glosa = document.getElementById("ing-glosa").value.trim().toUpperCase();

    if (!iddoc || !rut || !proveedor || !folio || !valor) {
        alert("Por favor complete todos los campos obligatorios del ingreso.");
        return;
    }

    const estadoInicial = enviarDirectoAdq ? "EN_ADQUISICIONES" : "EN_INGRESOS";
    const detalleHistorial = enviarDirectoAdq
        ? `Ingreso (${canal}), asignación ID ${iddoc}, digitación completa y egreso directo a Adquisiciones`
        : `Ingreso (${canal}), asignación ID ${iddoc} y digitación base (En bandeja de Ingresos)`;

    facturas.unshift({
        id: Date.now(),
        iddoc,
        canal,
        rut,
        proveedor,
        folio: folio.startsWith("Fact.") || folio.startsWith("Bol.") ? folio : `Fact. ${folio}`,
        valor,
        fechaEmision,
        fechaIngreso,
        diasTranscurridos: 0,
        glosa: glosa || "INGRESADO POR " + canal.toUpperCase(),
        oc: "",
        licitacion: "",
        certRecepcion: "",
        memo: "",
        unidadVB: "",
        estado: estadoInicial,
        fechaDerivacion: fechaIngreso,
        decreto: "",
        egreso: "",
        observacion: "",
        historial: [
            { fecha: "01/12/2026", oficina: "Oficina de Ingresos", detalle: detalleHistorial }
        ]
    });

    const siguienteId = !isNaN(Number(iddoc)) ? Number(iddoc) + 1 : iddoc;
    document.getElementById("form-ingresos").reset();
    document.getElementById("ing-iddoc").value = siguienteId;
    document.getElementById("ing-fecha-emision").value = "2026-11-30";
    document.getElementById("ing-fecha-ingreso").value = "2026-12-01";

    renderAll();
    alert(enviarDirectoAdq
        ? `Documento ID ${iddoc} ingresado y traspasado directamente a Adquisiciones.`
        : `Documento ID ${iddoc} guardado en Oficina de Ingresos.`);
}

document.getElementById("form-ingresos").addEventListener("submit", (e) => {
    e.preventDefault();
    crearRegistroIngreso(true);
});

function guardarSoloEnBandeja() {
    crearRegistroIngreso(false);
}

function avanzarAAdquisiciones(id) {
    const f = facturas.find(x => x.id === id);
    if (!f) return;
    f.estado = "EN_ADQUISICIONES";
    f.historial.push({
        fecha: "01/12/2026",
        oficina: "Oficina de Ingresos",
        detalle: "Egreso y traspaso hacia Departamento de Adquisiciones"
    });
    renderAll();
}

function derivarLoteAdq() {
    let count = 0;
    facturas.forEach(f => {
        if (f.estado === "EN_INGRESOS") {
            f.estado = "EN_ADQUISICIONES";
            f.historial.push({
                fecha: "01/12/2026",
                oficina: "Oficina de Ingresos",
                detalle: "Traspaso en lote hacia Departamento de Adquisiciones"
            });
            count++;
        }
    });
    renderAll();
    alert(count ? `Se traspasaron ${count} documento(s) en lote a Adquisiciones.` : "No hay documentos pendientes en Oficina de Ingresos.");
}

// =====================================================================
// MODALES ADQUISICIONES Y FINANZAS
// =====================================================================
function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.add("hidden"));
}

function abrirModalAdq(id) {
    const f = facturas.find(x => x.id === id);
    if (!f) return;
    document.getElementById("adq-doc-id").value = f.id;
    document.getElementById("adq-doc-resumen").textContent = `ID ${f.iddoc} — ${f.proveedor} (${f.folio} • ${formatCLP(f.valor)})`;
    document.getElementById("adq-oc").value = f.oc;
    document.getElementById("adq-licitacion").value = f.licitacion;
    document.getElementById("adq-recepcion").value = f.certRecepcion;
    document.getElementById("adq-memo").value = f.memo;
    document.getElementById("modal-adquisiciones").classList.remove("hidden");
}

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

function abrirModalDevolver(id) {
    const f = facturas.find(x => x.id === id);
    if (!f) return;
    document.getElementById("dev-doc-id").value = f.id;
    document.getElementById("dev-doc-resumen").textContent = `ID ${f.iddoc} — ${f.proveedor} (${f.folio})`;
    document.getElementById("dev-observacion").value = document.getElementById("dev-motivo-select").value;
    document.getElementById("modal-devolucion").classList.remove("hidden");
}

function actualizarMotivoDev(val) {
    document.getElementById("dev-observacion").value = (val !== "Otro") ? val : "";
}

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
        oficina: "Finanzas y Pagos",
        detalle: `DEVUELTO A ADQUISICIONES: ${obs}`
    });
    closeAllModals();
    renderAll();
});

function abrirModalPago(id) {
    const f = facturas.find(x => x.id === id);
    if (!f) return;
    document.getElementById("pago-doc-id").value = f.id;
    document.getElementById("pago-doc-resumen").textContent = `ID ${f.iddoc} — ${f.proveedor} • ${formatCLP(f.valor)}`;
    document.getElementById("modal-pago").classList.remove("hidden");
}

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
        oficina: "Finanzas y Pagos",
        detalle: `PAGADO — Decreto N° ${f.decreto} / Egreso N° ${f.egreso} (Reloj detenido)`
    });
    closeAllModals();
    renderAll();
});

// Inicializar al abrir
renderAll();