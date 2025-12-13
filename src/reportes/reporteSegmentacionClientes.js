import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();

async function generarReporteSegmentacion() {
    // 1. Consultar la vista con el análisis más reciente
    const datos = await prisma.$queryRaw`
        SELECT 
            nombre_cliente,
            compras_realizadas,
            monto_real,
            monto_esperado,
            diferencia,
            categoria
        FROM vw_segmentacion_clientes_actual
        ORDER BY categoria, diferencia DESC
    `;

    if (datos.length === 0) {
        console.log("No hay datos para generar el reporte.");
        return;
    }

    // 2. Crear encabezados del CSV
    const encabezados = [
        "Cliente",
        "Compras Realizadas",
        "Monto Real",
        "Monto Esperado",
        "Diferencia",
        "Categoría"
    ];

    // 3. Convertir datos a formato CSV
    const filas = datos.map(d =>
        [
            d.nombre_cliente,
            d.compras_realizadas,
            d.monto_real,
            d.monto_esperado,
            d.diferencia,
            d.categoria
        ].join(",")
    );

    const contenidoCSV = [
        encabezados.join(","),
        ...filas
    ].join("\n");

    // 4. Ruta del archivo
    const rutaReporte = path.join(
        process.cwd(),
        "reportes_generados",
        "reporte_segmentacion_clientes.csv"
    );

    // 5. Guardar archivo
    const BOM = "\uFEFF";
    fs.writeFileSync(rutaReporte, BOM + contenidoCSV, "utf8");

    console.log("Reporte generado correctamente:");
    console.log(rutaReporte);
}

generarReporteSegmentacion()
    .catch(err => console.error("Error al generar el reporte:", err))
    .finally(async () => {
        await prisma.$disconnect();
    });
