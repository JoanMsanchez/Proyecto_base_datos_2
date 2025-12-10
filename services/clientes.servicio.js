import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export function createCliente(data) {
    return prisma.clientes.create({ data });
}

export function getClientes() {
    return prisma.clientes.findMany();
}

export function getClienteById(id) {
    return prisma.clientes.findUnique({ where: { id_cliente: id } });
}

export function updateCliente(id, data) {
    return prisma.clientes.update({
    where: { id_cliente: id },
    data,
    });
}

export function deleteCliente(id) {
    return prisma.clientes.delete({
    where: { id_cliente: id },
    });
}
