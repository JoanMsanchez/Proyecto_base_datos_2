import { PrismaClient } from "@prisma/client";
import fs from "fs";

const prisma = new PrismaClient();

const tables = {
    clientes: prisma.clientes,
    proveedores: prisma.proveedores,
    categorias: prisma.categorias,
    productos: prisma.productos,
    ciudades: prisma.ciudades,
    empleados: prisma.empleados,
    cargos_empleados: prisma.cargos_empleados,
    ventas: prisma.ventas,
    detalle_ventas: prisma.detalle_ventas,
    facturas: prisma.facturas,
    metodos_pago: prisma.metodos_pago,
    pagos: prisma.pagos,
    historial_precios: prisma.historial_precios,
    movimientos_inventario: prisma.movimientos_inventario
};

async function exportAll() {

    for (const tableName in tables) {
    try {
        const rows = await tables[tableName].findMany();
        const filePath = `./exports/${tableName}.json`;

        fs.writeFileSync(filePath, JSON.stringify(rows, null, 2));

        console.log(`${tableName} exportado (${rows.length} registros)`);
    } catch (err) {
        console.error(`Error exportando ${tableName}:`, err.message);
    }
    }

    console.log("\nExportación completa.");

    await prisma.$disconnect();
}

exportAll();
