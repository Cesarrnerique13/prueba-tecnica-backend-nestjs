import { Injectable, NotFoundException } from '@nestjs/common';
import { Reservas, Productos, Cuotas } from '@prisma/client';
import { CrearReservasDto } from 'src/DTOs/crearReservas.dto';
import { ReservaResponseDto } from 'src/DTOs/reservaRepuesta.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ReservasService {
  constructor(private prisma: PrismaService) {}

  async crearReserva(data: CrearReservasDto): Promise<Reservas> {
    const productos: Productos[] = await this.prisma.productos.findMany({
      where: { id: { in: data.productosIds } },
    });

    if (productos.length !== data.productosIds.length) {
      throw new NotFoundException(`Uno o más productos no existen`);
    }

    const total = productos.reduce((sum, p) => sum + p.precio, 0);

    const reserva = await this.prisma.reservas.create({
      data: {
        clienteId: data.clienteId,
        productosIds: data.productosIds,
        cantidadCuotas: data.cantidadCuotas,
        total,
        estado: 'ACTIVA',
      },
    });

    const cuotas: { monto: number; numero: number }[] = [];
    const montoBase = parseFloat((total / data.cantidadCuotas).toFixed(2));
    let acumulado = 0;

    for (let i = 1; i <= data.cantidadCuotas; i++) {
      let monto = montoBase;

      if (i === data.cantidadCuotas) {
        monto = parseFloat((total - acumulado).toFixed(2));
      }

      cuotas.push({ monto, numero: i });
      acumulado += monto;
    }

    const cuotasCreadas: Cuotas[] = [];

    for (const cuota of cuotas) {
      const cuotaCreada = await this.prisma.cuotas.create({
        data: {
          reservaId: reserva.id,
          monto: cuota.monto,
          numero: cuota.numero,
        },
      });

      cuotasCreadas.push(cuotaCreada);
    }

    return {
      ...reserva,
      cuotas: cuotasCreadas,
    } as ReservaResponseDto;
  }
}
