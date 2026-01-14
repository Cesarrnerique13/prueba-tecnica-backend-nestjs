import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Cuotas } from '@prisma/client';
import { PagarCuotaDto } from 'src/DTOs/pagarCuotas.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CuotasService {
  constructor(private prisma: PrismaService) {}

  async pagarCuota(id: number, data: PagarCuotaDto): Promise<Cuotas> {
    const cuota = await this.prisma.cuotas.findUnique({
      where: { id },
      include: { reserva: true },
    });

    if (!cuota) {
      throw new NotFoundException(`Cuota No encontrada`);
    }

    if (cuota.reserva.estado === 'CANCELADA') {
      throw new BadRequestException(
        'No se puede pagar cuotas de una reserva cancelada',
      );
    }

    const pendiente = Number((cuota.monto - cuota.montoPagado).toFixed(2));

    if (data.monto > pendiente) {
      throw new BadRequestException(
        `No se puede pagar más del monto pendiente`,
      );
    }

    const nuevoMontoPagado = Number(
      (cuota.montoPagado + data.monto).toFixed(2),
    );
    const montoTotal = Number(cuota.monto.toFixed(2));
    const pagado = nuevoMontoPagado >= montoTotal;

    return this.prisma.cuotas.update({
      where: { id },
      data: {
        montoPagado: nuevoMontoPagado,
        pagado,
      },
    });
  }
}
