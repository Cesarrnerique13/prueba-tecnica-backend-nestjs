import {
  Controller,
  HttpCode,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { CuotasService } from './cuotas.service';
import { PagarCuotaDto } from 'src/DTOs/pagarCuotas.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Cuotas')
@Controller('cuotas')
export class CuotasController {
  constructor(private cuotasService: CuotasService) {}

  @Post('/:id/pagar')
  @ApiOperation({ summary: 'Pagar una cuota específica' })
  @ApiResponse({ status: 201, description: 'Cuota pagada exitosamente.' })
  @ApiResponse({
    status: 400,
    description: 'Monto inválido o mayor al pendiente',
  })
  @ApiParam({ name: 'id', type: 'number', description: 'ID de la cuota' })
  @ApiBody({ type: PagarCuotaDto })
  @HttpCode(201)
  async pagarCuota(
    @Body() data: PagarCuotaDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.cuotasService.pagarCuota(id, data);
  }
}
