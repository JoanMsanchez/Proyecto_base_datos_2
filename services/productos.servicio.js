import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export function createProducto(data) {
    return prisma.productos.create({ data });
}

export function getProductos() {
    return prisma.productos.findMany();
}

export function getProductoById(id) {
    return prisma.productos.findUnique({ where: { id_producto: id } });
}

export function updateProducto(id, data) {
    return prisma.productos.update({
    where: { id_producto: id },
    data,
    });
}

export function deleteProducto(id) {
    return prisma.productos.delete({
    where: { id_producto: id },
    });
}
