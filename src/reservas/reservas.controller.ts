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
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Reservas')
@Controller('reservas')
export class ReservasController {
  constructor(private reservasService: ReservasService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva reserva' })
  @ApiResponse({ status: 201, description: 'Reserva creada exitosamente.' })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  @ApiBody({ type: CrearReservasDto })
  @HttpCode(201)
  async crearReserva(@Body() data: CrearReservasDto) {
    return this.reservasService.crearReserva(data);
  }

  @Patch('/:id/total')
  @ApiOperation({ summary: 'Actualizar el total de una reserva' })
  @ApiResponse({
    status: 200,
    description: 'Total de la reserva actualizado exitosamente.',
  })
  @ApiResponse({ status: 400, description: 'Datos de entrada inválidos.' })
  @ApiParam({ name: 'id', type: 'number', description: 'ID de la reserva' })
  @ApiBody({ type: ActualizarTotalReserva })
  @HttpCode(200)
  async actualizarTotalReserva(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: ActualizarTotalReserva,
  ) {
    return this.reservasService.actualizarTotalReserva(id, data.total);
  }

  @Post('/:id/cancelar')
  @ApiParam({ name: 'id', type: 'number', description: 'ID de la reserva' })
  @ApiOperation({ summary: 'Cancelar una reserva' })
  @ApiResponse({ status: 200, description: 'Reserva cancelada exitosamente.' })
  @ApiResponse({ status: 400, description: 'No se puede cancelar la reserva.' })
  @HttpCode(200)
  async cancelarReserva(@Param('id', ParseIntPipe) id: number) {
    return await this.reservasService.cancelarReserva(id);
  }
}
