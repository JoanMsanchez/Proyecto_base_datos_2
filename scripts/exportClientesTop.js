import fs from "fs";
import { clientesTop } from "../reports/clientesTop.js";
import { exportToExcel } from "../exportReportsQueries/exportToExcel.js";

export async function exportClientesTop() {
    let data = await clientesTop();

    data = data.map(row =>
        Object.fromEntries(
            Object.entries(row).map(([key, value]) => [
                key,
                typeof value === "bigint" ? Number(value) : value
            ])
        )
    );

    fs.writeFileSync("./exports/clientesTop.json", JSON.stringify(data, null, 2));

    await exportToExcel("clientesTop", "Clientes Top", data);

    console.log("Exportado Clientes Top (JSON + Excel)");
}

exportClientesTop();

