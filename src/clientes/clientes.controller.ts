import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { CrearClienteDto } from 'src/DTOs/crearcliente.dto';
import { ActualizarClienteDto } from 'src/DTOs/actualizarcliente.dto';

@Controller('clientes')
export class ClientesController {
  constructor(private clienteService: ClientesService) {}

  @Get()
  @HttpCode(200)
  async todosClientes() {
    return this.clienteService.todosCleintes();
  }

  @Get('/:id')
  @HttpCode(200)
  async clientePorId(@Param('id', ParseIntPipe) id: number) {
    return this.clienteService.clientePorId(id);
  }

  @Post()
  @HttpCode(201)
  async crearCliente(@Body() data: CrearClienteDto) {
    return this.clienteService.crearCliente(data);
  }

  @Patch('/:id')
  @HttpCode(200)
  async actualizarCliente(
    @Body() data: ActualizarClienteDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.clienteService.actualizarCliente(id, data);
  }

  @Delete('/:id')
  @HttpCode(200)
  async borrarCliente(@Param('id', ParseIntPipe) id: number) {
    return this.clienteService.borrarCliente(id);
  }
}
