import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function kardex() {
    const resultado = await prisma.$queryRaw`
    SELECT 
        p.nombre_producto,
        mi.tipo_movimiento,
        mi.cantidad,
        mi.fecha_movimiento,
        mi.usuario,
        mi.motivo
    FROM Movimientos_Inventario mi
    JOIN Productos p ON p.id_producto = mi.id_producto
    ORDER BY mi.fecha_movimiento DESC;
    `;

    return resultado;
}
