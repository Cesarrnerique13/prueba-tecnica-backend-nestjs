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

@Controller('cuotas')
export class CuotasController {
  constructor(private cuotasService: CuotasService) {}

  @Post('/:id/pagar')
  @HttpCode(201)
  async pagarCouta(
    @Body() data: PagarCuotaDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.cuotasService.pagarCuota(id, data);
  }
}
