import fs from "fs";
import { productosMasVendidos } from "../reports/productosMasVendidos.js";
import { exportToExcel } from "./exportToExcel.js";

export async function exportProductosMasVendidos() {
    let data = await kardex();

    data = data.map(row =>
        Object.fromEntries(
            Object.entries(row).map(([key, value]) => [
                key,
                typeof value === "bigint" ? Number(value) : value
            ])
        )
    );

    fs.writeFileSync("./exports/productosMasVendidos.json", JSON.stringify(data, null, 2));

    await exportToExcel("productosMasVendidos", "Productos Más Vendidos", data);

    console.log("Exportado: JSON + Excel");
}

exportProductosMasVendidos();