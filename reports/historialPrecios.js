import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function historialPrecios() {
    const resultado = await prisma.$queryRaw`
    SELECT 
        p.nombre_producto,
        h.precio_anterior,
        h.precio_nuevo,
        h.fecha_cambio,
        h.motivo_cambio
    FROM Historial_Precios h
    JOIN Productos p ON p.id_producto = h.id_producto
    ORDER BY h.fecha_cambio DESC;
    `;

    return resultado;
}
