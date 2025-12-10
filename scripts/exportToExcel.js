import ExcelJS from "exceljs";
import fs from "fs";

export async function exportToExcel(filename, sheetName, data) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet(sheetName);

    if (!Array.isArray(data) || data.length === 0) {
        console.log(`No hay datos para exportar en ${filename}`);
        return;
    }

    sheet.columns = Object.keys(data[0]).map((key) => ({
        header: key,
        key: key,
        width: 25,
    }));

    data.forEach((item) => sheet.addRow(item));

    if (!fs.existsSync("./exports/excel")) {
        fs.mkdirSync("./exports/excel", { recursive: true });
    }

    await workbook.xlsx.writeFile(`./exports/excel/${filename}.xlsx`);

    console.log(`Excel generado: ./exports/excel/${filename}.xlsx`);
}
