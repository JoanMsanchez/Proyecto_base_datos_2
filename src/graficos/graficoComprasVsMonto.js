import { PrismaClient } from "@prisma/client";
import { ChartJSNodeCanvas } from "chartjs-node-canvas";
import * as ss from "simple-statistics";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();

// Tamaño del gráfico
const width = 900;
const height = 600;

// Inicializar Chart.js en Node
const chartJSNodeCanvas = new ChartJSNodeCanvas({
    width,
    height,
    backgroundColour: "white"
});

async function generarGrafico() {
    // 1. Obtener datos desde la vista
    const datos = await prisma.$queryRaw`
        SELECT compras_realizadas, monto_total
        FROM vw_clientes_top
    `;

    if (!datos || datos.length === 0) {
        console.log("No hay datos suficientes para generar el gráfico.");
        return;
    }

    // 2. Preparar puntos de dispersión
    const puntos = datos.map(d => ({
        x: Number(d.compras_realizadas),
        y: Number(d.monto_total)
    }));

    // 3. Preparar datos para regresión
    const pares = datos.map(d => [
        Number(d.compras_realizadas),
        Number(d.monto_total)
    ]);

    const regresion = ss.linearRegression(pares);
    const linea = ss.linearRegressionLine(regresion);

    // 4. Calcular extremos para la línea
    const xMin = Math.min(...puntos.map(p => p.x));
    const xMax = Math.max(...puntos.map(p => p.x));

    const datosLinea = [
        { x: xMin, y: linea(xMin) },
        { x: xMax, y: linea(xMax) }
    ];

    // 5. Configuración del gráfico
    const configuration = {
        type: "scatter",
        data: {
            datasets: [
                {
                    label: "Clientes",
                    data: puntos,
                    backgroundColor: "rgba(54, 162, 235, 0.8)",
                    pointRadius: 5
                },
                {
                    label: "Regresión lineal",
                    type: "line",
                    data: datosLinea,
                    borderColor: "rgba(255, 99, 132, 1)",
                    borderWidth: 3,
                    pointRadius: 0,
                    fill: false
                }
            ]
        },
        options: {
            scales: {
                x: {
                    title: {
                        display: true,
                        text: "Compras realizadas",
                        color: "#000",
                        font: {
                            size: 14,
                            weight: "bold"
                        }
                    },
                    ticks: {
                        color: "#000",
                        stepSize: 1,
                        precision: 0
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: "Monto total gastado",
                        color: "#000",
                        font: {
                            size: 14,
                            weight: "bold"
                        }
                    },
                    ticks: {
                        color: "#000"
                    }
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: "Relación entre Compras y Monto Total (Regresión Lineal)",
                    color: "#000",
                    font: {
                        size: 16,
                        weight: "bold"
                    }
                },
                legend: {
                    labels: {
                        color: "#000",
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    };

    // 6. Renderizar gráfico
    const imagen = await chartJSNodeCanvas.renderToBuffer(configuration);

    // 7. Guardar archivo
    const rutaGrafico = path.join(
        process.cwd(),
        "graficos_generados",
        "compras_vs_monto_regresion.png"
    );

    const carpetaGraficos = path.dirname(rutaGrafico);
    if (!fs.existsSync(carpetaGraficos)) {
        fs.mkdirSync(carpetaGraficos, { recursive: true });
    }

    fs.writeFileSync(rutaGrafico, imagen);

    console.log("Gráfico generado correctamente:");
    console.log(rutaGrafico);
}

generarGrafico()
    .catch(err => console.error("Error al generar el gráfico:", err))
    .finally(async () => {
        await prisma.$disconnect();
    });
