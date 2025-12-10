import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export function createCargo(data) {
    return prisma.cargos_empleados.create({ data });
}

export function getCargos() {
    return prisma.cargos_empleados.findMany();
}

export function getCargoById(id) {
    return prisma.cargos_empleados.findUnique({
    where: { id_cargo: id }
    });
}

export function updateCargo(id, data) {
    return prisma.cargos_empleados.update({
    where: { id_cargo: id },
    data,
    });
}

export function deleteCargo(id) {
    return prisma.cargos_empleados.delete({
    where: { id_cargo: id },
    });
}
