-- CreateTable
CREATE TABLE `cargos_empleados` (
    `id_cargo` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_cargo` VARCHAR(80) NOT NULL,
    `descripcion` VARCHAR(200) NULL,
    `estado_cargo` ENUM('Activo', 'Inactivo') NULL DEFAULT 'Activo',

    UNIQUE INDEX `nombre_cargo`(`nombre_cargo`),
    PRIMARY KEY (`id_cargo`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `categorias` (
    `id_categoria` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_categoria` VARCHAR(100) NOT NULL,
    `descripcion_categoria` VARCHAR(200) NULL,

    UNIQUE INDEX `nombre_categoria`(`nombre_categoria`),
    PRIMARY KEY (`id_categoria`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ciudades` (
    `id_ciudad` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_ciudad` VARCHAR(100) NOT NULL,

    UNIQUE INDEX `nombre_ciudad`(`nombre_ciudad`),
    PRIMARY KEY (`id_ciudad`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `clientes` (
    `id_cliente` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_cliente` VARCHAR(100) NOT NULL,
    `correo` VARCHAR(100) NOT NULL,
    `telefono` VARCHAR(15) NOT NULL,
    `direccion` VARCHAR(150) NOT NULL,
    `id_ciudad` INTEGER NOT NULL,

    UNIQUE INDEX `correo`(`correo`),
    INDEX `fk_clientes_ciudades`(`id_ciudad`),
    PRIMARY KEY (`id_cliente`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `detalle_ventas` (
    `id_detalle` INTEGER NOT NULL AUTO_INCREMENT,
    `id_venta` INTEGER NOT NULL,
    `id_producto` INTEGER NOT NULL,
    `cantidad` INTEGER NOT NULL,
    `precio_unitario` DECIMAL(10, 2) NOT NULL,

    INDEX `idx_detalle_producto`(`id_producto`),
    INDEX `idx_detalle_venta`(`id_venta`),
    UNIQUE INDEX `ux_detalle_venta_producto`(`id_venta`, `id_producto`),
    PRIMARY KEY (`id_detalle`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `empleados` (
    `id_empleado` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_empleado` VARCHAR(100) NOT NULL,
    `id_cargo` INTEGER NOT NULL,
    `salario` DECIMAL(10, 2) NOT NULL,
    `fecha_ingreso` DATE NOT NULL,
    `correo` VARCHAR(100) NULL,
    `telefono` VARCHAR(15) NULL,
    `estado_empleado` ENUM('Activo', 'Inactivo') NULL DEFAULT 'Activo',

    UNIQUE INDEX `correo`(`correo`),
    INDEX `fk_empleados_cargos`(`id_cargo`),
    PRIMARY KEY (`id_empleado`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `facturas` (
    `id_factura` INTEGER NOT NULL AUTO_INCREMENT,
    `id_venta` INTEGER NOT NULL,
    `numero_factura` VARCHAR(20) NOT NULL,
    `total_factura` DECIMAL(12, 2) NOT NULL,
    `fecha_factura` DATETIME(0) NOT NULL,
    `estado_factura` ENUM('Pendiente', 'Pagada', 'Cancelada') NULL DEFAULT 'Pendiente',

    UNIQUE INDEX `id_venta`(`id_venta`),
    UNIQUE INDEX `numero_factura`(`numero_factura`),
    INDEX `idx_factura_venta`(`id_venta`),
    PRIMARY KEY (`id_factura`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `historial_precios` (
    `id_historial` INTEGER NOT NULL AUTO_INCREMENT,
    `id_producto` INTEGER NOT NULL,
    `precio_anterior` DECIMAL(10, 2) NOT NULL,
    `precio_nuevo` DECIMAL(10, 2) NOT NULL,
    `fecha_cambio` DATETIME(0) NOT NULL,
    `motivo_cambio` VARCHAR(200) NULL,

    INDEX `idx_historial_producto`(`id_producto`),
    PRIMARY KEY (`id_historial`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `metodos_pago` (
    `id_metodo` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_metodo` VARCHAR(50) NOT NULL,

    UNIQUE INDEX `nombre_metodo`(`nombre_metodo`),
    PRIMARY KEY (`id_metodo`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `movimientos_inventario` (
    `id_movimiento` INTEGER NOT NULL AUTO_INCREMENT,
    `id_producto` INTEGER NOT NULL,
    `cantidad` INTEGER NOT NULL,
    `tipo_movimiento` ENUM('ENTRADA', 'SALIDA', 'AJUSTE') NOT NULL,
    `motivo` VARCHAR(200) NULL,
    `fecha_movimiento` DATETIME(0) NOT NULL DEFAULT (now()),
    `usuario` VARCHAR(100) NULL,
    `id_venta` INTEGER NULL,
    `id_detalle` INTEGER NULL,

    INDEX `idx_mov_producto`(`id_producto`),
    PRIMARY KEY (`id_movimiento`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pagos` (
    `id_pago` INTEGER NOT NULL AUTO_INCREMENT,
    `id_factura` INTEGER NOT NULL,
    `id_metodo` INTEGER NOT NULL,
    `monto` DECIMAL(12, 2) NOT NULL,
    `fecha_pago` DATETIME(0) NOT NULL,

    INDEX `idx_pago_factura`(`id_factura`),
    INDEX `idx_pago_metodo`(`id_metodo`),
    PRIMARY KEY (`id_pago`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `productos` (
    `id_producto` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_producto` VARCHAR(120) NOT NULL,
    `precio_unitario` DECIMAL(10, 2) NOT NULL,
    `stock` INTEGER NOT NULL,
    `id_proveedor` INTEGER NOT NULL,
    `id_categoria` INTEGER NOT NULL,

    UNIQUE INDEX `nombre_producto`(`nombre_producto`),
    INDEX `fk_productos_categorias`(`id_categoria`),
    INDEX `fk_productos_proveedores`(`id_proveedor`),
    PRIMARY KEY (`id_producto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `proveedores` (
    `id_proveedor` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre_proveedor` VARCHAR(100) NOT NULL,
    `contacto` VARCHAR(100) NOT NULL,
    `telefono` VARCHAR(15) NOT NULL,
    `correo` VARCHAR(100) NOT NULL,
    `direccion` VARCHAR(150) NOT NULL,
    `id_ciudad` INTEGER NOT NULL,

    UNIQUE INDEX `correo`(`correo`),
    INDEX `fk_proveedores_ciudades`(`id_ciudad`),
    PRIMARY KEY (`id_proveedor`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ventas` (
    `id_venta` INTEGER NOT NULL AUTO_INCREMENT,
    `id_cliente` INTEGER NOT NULL,
    `id_empleado` INTEGER NOT NULL,
    `fecha_venta` DATETIME(0) NOT NULL,
    `estado_venta` ENUM('Pendiente', 'Completada', 'Cancelada') NULL DEFAULT 'Pendiente',

    INDEX `idx_ventas_cliente`(`id_cliente`),
    INDEX `idx_ventas_empleado`(`id_empleado`),
    PRIMARY KEY (`id_venta`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `clientes` ADD CONSTRAINT `fk_clientes_ciudades` FOREIGN KEY (`id_ciudad`) REFERENCES `ciudades`(`id_ciudad`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `detalle_ventas` ADD CONSTRAINT `fk_detalle_ventas_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos`(`id_producto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `detalle_ventas` ADD CONSTRAINT `fk_detalle_ventas_venta` FOREIGN KEY (`id_venta`) REFERENCES `ventas`(`id_venta`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `empleados` ADD CONSTRAINT `fk_empleados_cargos` FOREIGN KEY (`id_cargo`) REFERENCES `cargos_empleados`(`id_cargo`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `facturas` ADD CONSTRAINT `fk_facturas_ventas` FOREIGN KEY (`id_venta`) REFERENCES `ventas`(`id_venta`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `historial_precios` ADD CONSTRAINT `fk_historial_producto` FOREIGN KEY (`id_producto`) REFERENCES `productos`(`id_producto`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `movimientos_inventario` ADD CONSTRAINT `fk_mov_prod` FOREIGN KEY (`id_producto`) REFERENCES `productos`(`id_producto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagos` ADD CONSTRAINT `fk_pagos_factura` FOREIGN KEY (`id_factura`) REFERENCES `facturas`(`id_factura`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `pagos` ADD CONSTRAINT `fk_pagos_metodo` FOREIGN KEY (`id_metodo`) REFERENCES `metodos_pago`(`id_metodo`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productos` ADD CONSTRAINT `fk_productos_categorias` FOREIGN KEY (`id_categoria`) REFERENCES `categorias`(`id_categoria`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productos` ADD CONSTRAINT `fk_productos_proveedores` FOREIGN KEY (`id_proveedor`) REFERENCES `proveedores`(`id_proveedor`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `proveedores` ADD CONSTRAINT `fk_proveedores_ciudades` FOREIGN KEY (`id_ciudad`) REFERENCES `ciudades`(`id_ciudad`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ventas` ADD CONSTRAINT `fk_ventas_clientes` FOREIGN KEY (`id_cliente`) REFERENCES `clientes`(`id_cliente`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ventas` ADD CONSTRAINT `fk_ventas_empleados` FOREIGN KEY (`id_empleado`) REFERENCES `empleados`(`id_empleado`) ON DELETE RESTRICT ON UPDATE CASCADE;
