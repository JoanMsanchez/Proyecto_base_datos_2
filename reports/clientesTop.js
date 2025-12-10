import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function clientesTop() {
    const resultado = await prisma.$queryRaw`
    SELECT 
        c.nombre_cliente,
        COUNT(v.id_venta) AS compras_realizadas,
      SUM(dv.cantidad * dv.precio_unitario) AS total_gastado
    FROM Ventas v
    JOIN Clientes c ON c.id_cliente = v.id_cliente
    JOIN Detalle_Ventas dv ON dv.id_venta = v.id_venta
    GROUP BY c.id_cliente
    ORDER BY total_gastado DESC;
    `;

    return resultado;
}
