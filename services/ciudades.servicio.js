import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export function createCiudad(data) {
    return prisma.ciudades.create({ data });
}

export function getCiudades() {
    return prisma.ciudades.findMany();
}

export function getCiudadById(id) {
    return prisma.ciudades.findUnique({ where: { id_ciudad: id } });
}

export function updateCiudad(id, data) {
    return prisma.ciudades.update({
    where: { id_ciudad: id },
    data,
    });
}

export function deleteCiudad(id) {
    return prisma.ciudades.delete({
    where: { id_ciudad: id },
    });
}
