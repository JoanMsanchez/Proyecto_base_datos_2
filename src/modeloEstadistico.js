import { PrismaClient } from "@prisma/client";
import * as ss from "simple-statistics";

const prisma = new PrismaClient();

async function aplicarModelo() {
    // 1. Obtener datos desde la vista
    const datos = await prisma.$queryRaw`SELECT * FROM vw_clientes_top`;

    // Extraer variables X (compras) y Y (monto)
    const compras = datos.map(x => Number(x.compras_realizadas));
    const montos = datos.map(x => Number(x.monto_total));

    // 2. Calcular correlación
    const correlacion = ss.sampleCorrelation(compras, montos);

    // 3. Obtener regresión lineal
    // Formato requerido para la librería: [[x1, y1], [x2, y2], ...]
    const pares = datos.map(x => [
        Number(x.compras_realizadas),
        Number(x.monto_total)
    ]);

    const regresion = ss.linearRegression(pares); // devuelve { m: pendiente, b: intercepto }

    const linea = ss.linearRegressionLine(regresion); // función predictiva

    // 4. Probar predicción (ejemplo)
    const prediccion = linea(10); // ¿cuánto gasta un cliente que compra 10 veces?

    console.log("Correlación:", correlacion);
    console.log("Regresión lineal: monto = m*compras + b");
    console.log("m (pendiente):", regresion.m);
    console.log("b (intercepto):", regresion.b);
    console.log("Predicción para 10 compras:", prediccion);
}

aplicarModelo()
    .catch(err => console.error(err))
    .finally(() => prisma.$disconnect());
