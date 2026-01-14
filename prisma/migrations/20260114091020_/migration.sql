/*
  Warnings:

  - The `estado` column on the `reservas` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to drop the `cuotas` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "EstadoReserva" AS ENUM ('ACTIVA', 'CANCELADA');

-- DropForeignKey
ALTER TABLE "cuotas" DROP CONSTRAINT "cuotas_reservaId_fkey";

-- AlterTable
ALTER TABLE "clientes" RENAME CONSTRAINT "Clientes_pkey" TO "clientes_pkey";

-- AlterTable
ALTER TABLE "productos" RENAME CONSTRAINT "Productos_pkey" TO "productos_pkey";

-- AlterTable
ALTER TABLE "reservas" DROP COLUMN "estado",
ADD COLUMN     "estado" "EstadoReserva" NOT NULL DEFAULT 'ACTIVA';

-- DropTable
DROP TABLE "cuotas";

-- CreateTable
CREATE TABLE "Cuotas" (
    "id" SERIAL NOT NULL,
    "reservaId" INTEGER NOT NULL,
    "numero" INTEGER NOT NULL,
    "monto" DOUBLE PRECISION NOT NULL,
    "pagado" BOOLEAN NOT NULL DEFAULT false,
    "montoPagado" DOUBLE PRECISION NOT NULL DEFAULT 0,

    CONSTRAINT "Cuotas_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Cuotas_reservaId_idx" ON "Cuotas"("reservaId");

-- AddForeignKey
ALTER TABLE "Cuotas" ADD CONSTRAINT "Cuotas_reservaId_fkey" FOREIGN KEY ("reservaId") REFERENCES "reservas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- RenameIndex
ALTER INDEX "Clientes_email_key" RENAME TO "clientes_email_key";
