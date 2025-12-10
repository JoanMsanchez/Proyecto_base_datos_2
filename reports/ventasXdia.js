import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function ventasXdia() {
    const resultado = await prisma.$queryRaw`
    SELECT 
        DATE(v.fecha_venta) AS fecha,
        COUNT(*) AS total_ventas,
      SUM(dv.cantidad * dv.precio_unitario) AS total_ingresos
    FROM Ventas v
    JOIN Detalle_Ventas dv ON dv.id_venta = v.id_venta
    GROUP BY DATE(v.fecha_venta)
    ORDER BY fecha DESC;
    `;

    return resultado;
}
