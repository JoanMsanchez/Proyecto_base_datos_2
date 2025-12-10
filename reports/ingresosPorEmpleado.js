import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function ingresosPorEmpleado() {
    const resultado = await prisma.$queryRaw`
    SELECT 
        e.nombre_empleado,
        COUNT(v.id_venta) AS ventas_realizadas,
      SUM(dv.cantidad * dv.precio_unitario) AS total_generado
    FROM Ventas v
    JOIN Empleados e ON e.id_empleado = v.id_empleado
    JOIN Detalle_Ventas dv ON dv.id_venta = v.id_venta
    GROUP BY e.id_empleado
    ORDER BY total_generado DESC;
    `;

    return resultado;
}
