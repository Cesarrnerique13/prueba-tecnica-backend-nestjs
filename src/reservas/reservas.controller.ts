import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ReservasService } from './reservas.service';
import { CrearReservasDto } from 'src/DTOs/crearReservas.dto';

@Controller('reservas')
export class ReservasController {
  constructor(private reservasService: ReservasService) {}

  @Post()
  @HttpCode(201)
  async crearReserva(@Body() data: CrearReservasDto) {
    return this.reservasService.crearReserva(data);
  }
}
