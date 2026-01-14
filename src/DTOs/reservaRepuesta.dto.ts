import { EstadoReserva } from '@prisma/client';

export class ReservaResponseDto {
  id: number;
  clienteId: number;
  total: number;
  estado: EstadoReserva;
  productosIds: number[];
  cantidadCuotas: number;
  createdAt: Date;
  cuotas: { monto: number; numero: number }[];
}
