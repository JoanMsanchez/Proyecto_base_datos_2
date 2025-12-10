import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export function createCategoria(data) {
    return prisma.categorias.create({ data });
}

export function getCategorias() {
    return prisma.categorias.findMany();
}

export function getCategoriaById(id) {
    return prisma.categorias.findUnique({ where: { id_categoria: id } });
}

export function updateCategoria(id, data) {
    return prisma.categorias.update({
    where: { id_categoria: id },
    data,
    });
}

export function deleteCategoria(id) {
    return prisma.categorias.delete({
    where: { id_categoria: id },
    });
}
