import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export function createProveedor(data) {
    return prisma.proveedores.create({ data });
}

export function getProveedores() {
    return prisma.proveedores.findMany();
}

export function getProveedorById(id) {
    return prisma.proveedores.findUnique({ where: { id_proveedor: id } });
}

export function updateProveedor(id, data) {
    return prisma.proveedores.update({
    where: { id_proveedor: id },
    data,
    });
}

export function deleteProveedor(id) {
    return prisma.proveedores.delete({
    where: { id_proveedor: id },
    });
}
