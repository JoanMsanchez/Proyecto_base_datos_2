import fs from "fs";
import csv from "csv-parser";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function importCSV() {

    const stringFields = [
    "telefono",
    "correo",
    "direccion",
    "nombre_cliente",
    "nombre_empleado",
    "nombre_producto",
    "contacto",
    "motivo",
    "usuario"
    ];

    const folder = "./imports";

    const files = fs.readdirSync(folder).filter(f => f.endsWith(".csv"));

    if (files.length === 0) {
    console.log("No hay archivos CSV en la carpeta /imports");
    return;
    }

    console.log("Archivos detectados:", files);

    for (const file of files) {
    const tableName = file.replace(".csv", "");
    const filePath = `${folder}/${file}`;

    console.log(`\nImportando ${file} → tabla ${tableName}`);

    if (!prisma[tableName]) {
        console.log(`ERROR: La tabla "${tableName}" no existe en Prisma. Saltando...`);
        continue;
    }

    const rows = [];

    await new Promise((resolve, reject) => {
        fs.createReadStream(filePath)
        .pipe(csv())
        .on("data", (row) => rows.push(row))
        .on("end", resolve)
        .on("error", reject);
    });

    console.log(`${rows.length} registros cargados desde ${file}`);

    for (const row of rows) {

        for (const key in row) {

        if (stringFields.includes(key)) {
            row[key] = String(row[key]);
            continue;
        }

        if (typeof row[key] === "string" && row[key].startsWith("0")) {
            continue;
        }

        if (!isNaN(row[key]) && row[key] !== "") {
            row[key] = Number(row[key]);
        }
        }

        try {
        await prisma[tableName].create({ data: row });
        } catch (err) {
        console.log(`Error insertando en ${tableName}:`, err.message);
        }
    }

    console.log(`Importación de ${tableName} completada.`);
    }

    await prisma.$disconnect();
    console.log("\nTodo finalizado.");
}

importCSV();
