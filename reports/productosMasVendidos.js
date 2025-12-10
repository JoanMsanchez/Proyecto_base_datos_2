import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function productosMasVendidos() {
    const resultado = await prisma.$queryRaw`
    SELECT 
        p.nombre_producto,
        SUM(dv.cantidad) AS total_vendido
    FROM Detalle_Ventas dv
    JOIN Productos p ON p.id_producto = dv.id_producto
    GROUP BY p.id_producto
    ORDER BY total_vendido DESC
    LIMIT 10;
    `;

    return resultado;
}
