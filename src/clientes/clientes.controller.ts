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
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Clientes')
@Controller('clientes')
export class ClientesController {
  constructor(private clienteService: ClientesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los clientes' })
  @ApiResponse({ status: 200, description: 'Lista de clientes' })
  @HttpCode(200)
  async todosClientes() {
    return this.clienteService.todosClientes();
  }

  @Get('/:id')
  @ApiOperation({ summary: 'Obtener cliente por ID' })
  @ApiParam({ name: 'id', type: 'number', description: 'ID del cliente' })
  @ApiResponse({ status: 200, description: 'Cliente encontrado' })
  @ApiResponse({ status: 404, description: 'Cliente no encontrado' })
  @HttpCode(200)
  async clientePorId(@Param('id', ParseIntPipe) id: number) {
    return this.clienteService.clientePorId(id);
  }

  @Post()
  @ApiBody({ type: CrearClienteDto })
  @ApiOperation({ summary: 'Crear un nuevo cliente' })
  @ApiResponse({ status: 201, description: 'Cliente creado correctamente' })
  @ApiResponse({ status: 400, description: 'Error de validación' })
  @HttpCode(201)
  async crearCliente(@Body() data: CrearClienteDto) {
    return this.clienteService.crearCliente(data);
  }

  @Patch('/:id')
  @ApiBody({ type: ActualizarClienteDto })
  @ApiOperation({ summary: 'Actualizar un cliente existente' })
  @ApiParam({ name: 'id', type: 'number', description: 'ID del cliente' })
  @ApiResponse({
    status: 200,
    description: 'Cliente actualizado correctamente',
  })
  @ApiResponse({ status: 400, description: 'Error de validación' })
  @ApiResponse({ status: 404, description: 'Cliente no encontrado' })
  @HttpCode(200)
  async actualizarCliente(
    @Body() data: ActualizarClienteDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.clienteService.actualizarCliente(id, data);
  }

  @Delete('/:id')
  @ApiOperation({ summary: 'Borrar un cliente por ID' })
  @ApiParam({ name: 'id', type: 'number', description: 'ID del cliente' })
  @ApiResponse({ status: 200, description: 'Cliente borrado correctamente' })
  @ApiResponse({ status: 404, description: 'Cliente no encontrado' })
  @HttpCode(200)
  async borrarCliente(@Param('id', ParseIntPipe) id: number) {
    return this.clienteService.borrarCliente(id);
  }
}
