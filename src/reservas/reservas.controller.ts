import {
  Body,
  Controller,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ReservasService } from './reservas.service';
import { CrearReservasDto } from 'src/DTOs/crearReservas.dto';
import { ActualizarTotalReserva } from 'src/DTOs/actualizarReserva.dto';

@Controller('reservas')
export class ReservasController {
  constructor(private reservasService: ReservasService) {}

  @Post()
  @HttpCode(201)
  async crearReserva(@Body() data: CrearReservasDto) {
    return this.reservasService.crearReserva(data);
  }

  @Patch('/:id/total')
  @HttpCode(200)
  async actualizarTotalReseva(
    @Param('id', ParseIntPipe) id: number,
    @Body() Data: ActualizarTotalReserva,
  ) {
    return this.reservasService.actualizarTotalReserva(id, Data.total);
  }

  @Post('/:id/cancelar')
  @HttpCode(200)
  async cancelarReserva(@Param('id', ParseIntPipe) id: number) {
    return await this.reservasService.cancelarReserva(id);
  }
}
