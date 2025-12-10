import fs from "fs";
import { ventasXdia } from "../reports/ventasXdia.js";
import { exportToExcel } from "./exportToExcel.js";

export async function exportVentasXdia() {
    let data = await ventasXdia();

    console.log("Datos obtenidos:", data);

    data = data.map(row =>
        Object.fromEntries(
            Object.entries(row).map(([key, value]) => [
                key,
                typeof value === "bigint" ? Number(value) : value
            ])
        )
    );

    fs.writeFileSync("./exports/ventasXdia.json", JSON.stringify(data, null, 2));

    await exportToExcel("ventasXdia", "Ventas por Día", data);

    console.log("Reportes exportados: JSON + Excel");
}

exportVentasXdia();
