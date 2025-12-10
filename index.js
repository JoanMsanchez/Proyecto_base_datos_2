import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("Conectando a la base de datos...");

}

main()
    .catch((error) => {
    console.error("Error ejecutando Prisma:", error);
    })
    .finally(async () => {
    console.log("Cerrando conexión...");
    await prisma.$disconnect();
    });