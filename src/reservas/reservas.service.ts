import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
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

  async actualizarTotalReserva(
    id: number,
    nuevoTotal: number,
  ): Promise<Reservas> {
    const reserva = await this.prisma.reservas.findUnique({
      where: { id },
      include: { cuotas: true },
    });

    if (!reserva) {
      throw new NotFoundException(`Reserva con ID ${id} no encontrada`);
    }

    const totalPagado = reserva.cuotas.reduce(
      (sum, cuota) => sum + cuota.montoPagado,
      0,
    );
    if (nuevoTotal < totalPagado) {
      throw new BadRequestException(
        `El nuevo total no puede ser menor que el total pagado (${totalPagado})`,
      );
    }

    const cuotasPendientes = reserva.cuotas.filter((c) => !c.pagado);
    if (cuotasPendientes.length === 0) {
      if (nuevoTotal > reserva.total) {
        const diferencia = nuevoTotal - reserva.total;
        await this.prisma.cuotas.create({
          data: {
            reservaId: reserva.id,
            monto: diferencia,
            numero: reserva.cuotas.length + 1,
          },
        });
      }
    } else {
      const nuevoTotalPendiente = nuevoTotal - totalPagado;

      if (nuevoTotalPendiente < 0) {
        throw new BadRequestException('Error al redistribuir cuotas');
      }

      const cuotaBase = parseFloat(
        (nuevoTotalPendiente / cuotasPendientes.length).toFixed(2),
      );
      let acumulado = 0;

      for (let i = 0; i < cuotasPendientes.length; i++) {
        let monto = cuotaBase;
        if (i === cuotasPendientes.length - 1) {
          monto = parseFloat((nuevoTotalPendiente - acumulado).toFixed(2));
        }

        await this.prisma.cuotas.update({
          where: { id: cuotasPendientes[i].id },
          data: { monto: cuotasPendientes[i].montoPagado + monto },
        });

        acumulado += monto;
      }
    }

    return this.prisma.reservas.update({
      where: { id: reserva.id },
      data: { total: nuevoTotal },
      include: { cuotas: true },
    });
  }

  async cancelarReserva(id: number) {
    const reserva = await this.prisma.reservas.findUnique({
      where: { id },
    });

    if (!reserva) {
      throw new NotFoundException('Esta reserva no existe');
    }

    if (reserva.estado === 'CANCELADA') {
      throw new BadRequestException('La reserva ya está cancelada');
    }

    await this.prisma.reservas.update({
      where: { id },
      data: { estado: 'CANCELADA' },
    });

    return {
      message: 'Reserva cancelada exitosamente',
    };
  }
}
