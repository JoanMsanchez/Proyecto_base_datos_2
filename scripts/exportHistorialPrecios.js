import fs from "fs";
import { historialPrecios } from "../reports/historialPrecios.js";
import { exportToExcel } from "./exportToExcel.js";

export async function exportHistorialPrecios() {
    let data = await historialPrecios();


    data = data.map(row =>
        Object.fromEntries(
            Object.entries(row).map(([key, value]) => [
                key,
                typeof value === "bigint" ? Number(value) : value
            ])
        )
    );

    fs.writeFileSync("./exports/historialPrecios.json", JSON.stringify(data, null, 2));

    await exportToExcel("historialPrecios", "Historial de Precios", data);

    console.log("Exportado Historial de Precios (JSON + Excel)");
}

exportHistorialPrecios();

