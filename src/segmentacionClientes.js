import { PrismaClient } from "@prisma/client";
import * as ss from "simple-statistics";

const prisma = new PrismaClient();

async function ejecutarSegmentacionClientes() {
    // 1️⃣ Obtener datos agregados por cliente
    const datos = await prisma.$queryRaw`
        SELECT id_cliente, nombre_cliente, compras_realizadas, monto_total
        FROM vw_clientes_top
    `;

    if (datos.length < 3) {
        console.log("No hay suficientes datos para aplicar el modelo.");
        return;
    }

    // 2️⃣ Construir el modelo estadístico global
    const pares = datos.map(c => [
        Number(c.compras_realizadas),
        Number(c.monto_total)
    ]);

    const regresion = ss.linearRegression(pares);
    const modelo = ss.linearRegressionLine(regresion);

    console.log("Modelo calculado:");
    console.log(`m = ${regresion.m}`);
    console.log(`b = ${regresion.b}`);

    // 3️⃣ Aplicar el modelo a cada cliente
    const resultados = datos.map(c => {
        const compras = Number(c.compras_realizadas);
        const montoReal = Number(c.monto_total);
        const montoEsperado = modelo(compras);
        const diferencia = montoReal - montoEsperado;
        const porcentaje = diferencia / montoEsperado;

        let categoria;
        if (porcentaje >= 0.2) {
            categoria = "VIP";
        } else if (porcentaje <= -0.2) {
            categoria = "Upselling";
        } else {
            categoria = "Normal";
        }

        return {
            id_cliente: c.id_cliente,
            compras_realizadas: compras,
            monto_real: Number(montoReal.toFixed(2)),
            monto_esperado: Number(montoEsperado.toFixed(2)),
            diferencia: Number(diferencia.toFixed(2)),
            categoria
        };
    });

    // 4️⃣ Guardar resultados en la base de datos
    for (const r of resultados) {
        await prisma.$executeRaw`
            INSERT INTO Segmentacion_Clientes
            (id_cliente, compras_realizadas, monto_real, monto_esperado, diferencia, categoria, fecha_analisis)
            VALUES (
                ${r.id_cliente},
                ${r.compras_realizadas},
                ${r.monto_real},
                ${r.monto_esperado},
                ${r.diferencia},
                ${r.categoria},
                NOW()
            )
        `;
    }

    console.log("Segmentación de clientes guardada correctamente.");
}

ejecutarSegmentacionClientes()
    .catch(err => console.error(err))
    .finally(() => prisma.$disconnect());