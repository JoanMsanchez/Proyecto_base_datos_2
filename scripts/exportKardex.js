import fs from "fs";
import { kardex } from "../reports/kardex.js";
import { exportToExcel } from "./exportToExcel.js";

export async function exportKardex() {
    let data = await kardex();

    data = data.map(row =>
        Object.fromEntries(
            Object.entries(row).map(([key, value]) => [
                key,
                typeof value === "bigint" ? Number(value) : value
            ])
        )
    );

    fs.writeFileSync("./exports/kardex.json", JSON.stringify(data, null, 2));

    await exportToExcel("kardex", "Kardex", data);

    console.log("Exportado Kardex (JSON + Excel)");
}

exportKardex();
