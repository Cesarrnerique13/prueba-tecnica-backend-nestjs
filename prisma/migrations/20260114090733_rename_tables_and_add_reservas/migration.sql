-- Renombrar tablas existentes (sin borrar datos)
ALTER TABLE "Clientes" RENAME TO "clientes";
ALTER TABLE "Productos" RENAME TO "productos";

-- Crear tabla Reservas
CREATE TABLE "reservas" (
    "id" SERIAL PRIMARY KEY,
    "total" DOUBLE PRECISION NOT NULL,
    "estado" TEXT NOT NULL DEFAULT 'ACTIVA',
    "clienteId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "productosIds" INTEGER[],
    "cantidadCuotas" INTEGER NOT NULL
);

-- Crear tabla Cuotas
CREATE TABLE "cuotas" (
    "id" SERIAL PRIMARY KEY,
    "reservaId" INTEGER NOT NULL,
    "numero" INTEGER NOT NULL,
    "monto" DOUBLE PRECISION NOT NULL,
    "pagado" BOOLEAN NOT NULL DEFAULT false,
    "montoPagado" DOUBLE PRECISION NOT NULL DEFAULT 0
);

-- Crear índices
CREATE INDEX "reservas_clienteId_idx" ON "reservas"("clienteId");
CREATE INDEX "cuotas_reservaId_idx" ON "cuotas"("reservaId");

-- Agregar relación de Reservas a Clientes
ALTER TABLE "reservas" ADD CONSTRAINT "reservas_clienteId_fkey" 
    FOREIGN KEY ("clienteId") REFERENCES "clientes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Agregar relación de Cuotas a Reservas
ALTER TABLE "cuotas" ADD CONSTRAINT "cuotas_reservaId_fkey" 
    FOREIGN KEY ("reservaId") REFERENCES "reservas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;