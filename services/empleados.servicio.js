import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export function createEmpleado(data) {
    return prisma.empleados.create({ data });
}

export function getEmpleados() {
    return prisma.empleados.findMany();
}

export function getEmpleadoById(id) {
    return prisma.empleados.findUnique({
    where: { id_empleado: id }
    });
}

export function updateEmpleado(id, data) {
    return prisma.empleados.update({
    where: { id_empleado: id },
    data,
    });
}

export function deleteEmpleado(id) {
    return prisma.empleados.delete({
    where: { id_empleado: id },
    });
}
