// Extracto de lib/excel/export.ts — solo los helpers de estilo,
// sin las funciones que arman el reporte con datos reales de la empresa.
import ExcelJS from "exceljs";

const COLOR = {
  headerFill: "FF000000",
  headerText: "FFFFFFFF",
  valueFill: "FFB6D7A8",       // verde claro para celdas con valor en gastos
  resumenFill: "FFD9EAD3",     // verde muy claro para headers de Resumen
  adelantoFill: "FFD9EAD3",    // Personal: fila Adelanto
  descuentoFill: "FFF4CCCC",   // Personal: fila Descuento Adelanto
  reporteRow2: "FFD9EAD3",     // Reporte: fila Ingreso/Montos
  positivo: "FFD9EAD3",        // Ganancia/+Cajas positivo
  negativo: "FFF4CCCC",        // Ganancia/+Cajas negativo
  tabGastos: "FFE06666",       // pestañas Gastos: rojo/coral
  tabReporte: "FF93C47D",      // pestaña Reporte: verde
  tabResumen: "FF6FA8DC",      // pestaña Resumen: azul
};

const FMT_MONEY = '"$"#,##0';

function aplicarHeaderMeses(ws: ExcelJS.Worksheet, fila: number, columnas: number) {
  const row = ws.getRow(fila);
  for (let c = 1; c <= columnas; c++) {
    const cell = row.getCell(c);
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: COLOR.headerFill } };
    cell.font = { bold: true, color: { argb: COLOR.headerText } };
    cell.alignment = { horizontal: "center", vertical: "middle" };
  }
}

function aplicarFormatoMoneda(cell: ExcelJS.Cell) {
  cell.numFmt = FMT_MONEY;
}
