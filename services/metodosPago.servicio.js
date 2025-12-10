import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export function createMetodoPago(data) {
    return prisma.metodos_pago.create({ data });
}

export function getMetodosPago() {
    return prisma.metodos_pago.findMany();
}

export function getMetodoPagoById(id) {
    return prisma.metodos_pago.findUnique({
    where: { id_metodo: id }
    });
}

export function updateMetodoPago(id, data) {
    return prisma.metodos_pago.update({
    where: { id_metodo: id },
    data,
    });
}

export function deleteMetodoPago(id) {
    return prisma.metodos_pago.delete({
    where: { id_metodo: id },
    });
}
