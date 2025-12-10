import fs from "fs";
import { ingresosPorEmpleado } from "../reports/ingresosPorEmpleado.js";
import { exportToExcel } from "./exportToExcel.js";

export async function exportIngresosPorEmpleado() {
    let data = await ingresosPorEmpleado();

    data = data.map(row =>
        Object.fromEntries(
            Object.entries(row).map(([key, value]) => [
                key,
                typeof value === "bigint" ? Number(value) : value
            ])
        )
    );

    fs.writeFileSync("./exports/ingresosPorEmpleado.json", JSON.stringify(data, null, 2));

    await exportToExcel("ingresosPorEmpleado", "Ingresos por Empleado", data);

    console.log("Exportado Ingresos por Empleado (JSON + Excel)");
}

exportIngresosPorEmpleado();
