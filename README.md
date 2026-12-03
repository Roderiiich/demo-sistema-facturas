
# Sistema de Control y Trazabilidad de Facturas y Boletas — DAF Tomé

Plataforma web interna desarrollada para la **Dirección de Administración y Finanzas (DAF)** de la **Ilustre Municipalidad de Tomé**. Este proyecto moderniza y centraliza el control documental de facturas y boletas de honorarios desde su recepción inicial hasta la emisión del decreto de pago, garantizando el cumplimiento estricto de los plazos establecidos por la **Ley N° 21.131 (Pago a 30 Días)**.

---

## 🎯 Propósito y Meta del Proyecto

En la gestión municipal tradicional, los documentos tributarios suelen transitar de forma fragmentada entre distintas oficinas y unidades técnicas (Oficina de Partes, Adquisiciones, DOM, DIDECO, Operaciones y Finanzas), dificultando saber exactamente dónde se encuentra un documento, cuánto tiempo lleva retenido o por qué fue devuelto.

**La meta principal de este sistema es lograr trazabilidad total y cero vencimientos**, permitiendo a la DAF:
* **Eliminar cuellos de botella administrativos:** Detectar oportunamente qué facturas están próximas a vencer mediante un semáforo automático (`0–15 días`, `16–22 días`, `+23 días`) antes de que superen el límite legal de 30 días.
* **Unificar el flujo entre departamentos:** Conectar en una sola línea de tiempo el trabajo de **Oficina de Ingresos** (registro y asignación de providencia), **Adquisiciones** (respaldo con Orden de Compra, licitación y vistos buenos técnicos) y **Finanzas** (auditoría, decreto de pago y egreso contable).
* **Agilizar la atención a proveedores:** Entregar respuestas inmediatas, precisas y verificables ante consultas telefónicas o presenciales sobre el estado exacto de sus pagos, reduciendo reclamos y reprocesos.

---

## 🔄 Flujo de Trabajo y Módulos del Sistema

El sistema replica el ciclo de vida real de un documento tributario dentro de la municipalidad, dividido en cinco vistas operativas:

1. **Inicio / Resumen (Panel Ejecutivo)**
   - Muestra indicadores clave (KPI) en tiempo real con el total de documentos en trámite y su distribución por nivel de urgencia.
   - Incluye una nómina consolidada con filtros combinables por ID/Providencia, RUT, proveedor, etapa actual y semáforo de días transcurridos[cite: 9].

2. **Oficina de Ingresos (Punto de Partes y Digitación)**
   - Permite registrar cada factura o boleta asignándole su **N° de Providencia / ID**, fecha de emisión SII, fecha de ingreso municipal y canal de recepción.
   - Al guardar el documento se inicia automáticamente el reloj de los 30 días, pudiendo derivarlo de inmediato a Adquisiciones o mantenerlo en bandeja para despachos en lote[cite: 9].

3. **Departamento de Adquisiciones (Armado de Expediente y V°B°)**
   - Gestiona la vinculación del documento tributario con su **Orden de Compra (O/C)**, **ID de Licitación / ChileCompra**, **Certificado de Recepción Conforme** y **Memo / FUSA**.
   - Permite registrar salidas y retornos hacia unidades técnicas externas (`DOM`, `DIDECO`, `Operaciones`, `Jefatura DAF`) para firmas de conformidad, además de gestionar expedientes devueltos desde Finanzas[cite: 9].

4. **Finanzas y Pagos (Auditoría Final y Egreso)**
   - Presenta la cola de pago priorizada por antigüedad para asegurar el cumplimiento del cierre contable y la Ley de 30 Días.
   - Permite **Devolver** un expediente a Adquisiciones exigiendo un motivo específico (por ejemplo, falta de firma conforme o diferencia de monto con la O/C), o **Pagar** registrando el **N° de Decreto de Pago** y **N° de Egreso SMC**, deteniendo definitivamente el reloj de plazo[cite: 9].

5. **Buscador de Proveedores (Transparencia y Consulta Rápida)**
   - Buscador transversal por RUT, Razón Social, N° de Factura o Providencia que despliega la hoja de ruta cronológica completa de cada documento con fechas, oficinas intervinientes y observaciones[cite: 9].

---

