# MiClik Finanzas — Showcase

Panel interno (Next.js) para que la financiera gestione gastos fijos y variables, personal, impuestos, reportes de ingresos y resumen financiero por sucursal, reemplazando un control que antes se llevaba en Excel — con export/import a Excel para no romper el flujo de trabajo existente.

Este repo es una **muestra sin capturas**: es una herramienta interna con datos financieros reales de la empresa, así que no hay código completo ni pantallas — solo un par de fragmentos de código genéricos, sin ningún dato de negocio.

## Qué hace

- Registro de gastos fijos/variables, personal e impuestos por sucursal
- Reporte de ingresos y resumen financiero calculado on-the-fly
- Roles con permisos distintos (Admin, Jefe, Agente)
- Export/import a Excel con el mismo formato visual que usaba el equipo en la planilla original

## Mi rol

Desarrollo full stack completo: modelo de datos, RLS multi-sucursal en Supabase, frontend, y el motor de export a Excel replicando el formato que ya usaba la empresa.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Supabase (RLS) · Tailwind v4 · Radix UI · React Hook Form + Zod · TanStack Table · Recharts · ExcelJS

## Código de muestra

- [`samples/permisos.ts`](samples/permisos.ts) — control de acceso por rol, patrón simple y explícito.
- [`samples/table.tsx`](samples/table.tsx) — componente de tabla reutilizable, genérico.
- [`samples/excel-export-helpers.ts`](samples/excel-export-helpers.ts) — extracto de los helpers de estilo del motor de export a Excel (colores, formato de moneda), sin las funciones que arman el reporte con datos reales.

---

¿Querés ver más código o una demo en vivo? [Contactame](https://www.linkedin.com/in/valentin-gonzalo-fiaccola-b0ab92369/).
