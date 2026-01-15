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
import { ProductosService } from './producto.service';
import { ActualizarProductoDto } from 'src/DTOs/actualizarproducto.dto';
import { CrearProductoDto } from 'src/DTOs/crearproducto.dto';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Productos')
@Controller('productos')
export class ProductosController {
  constructor(private productoService: ProductosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los productos' })
  @ApiResponse({ status: 200, description: 'Lista de productos' })
  @HttpCode(200)
  async todosProductos() {
    return this.productoService.todosProductos();
  }

  @Get('/:id')
  @ApiOperation({ summary: 'Obtener producto por ID' })
  @ApiResponse({ status: 200, description: 'Producto encontrado' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  @ApiParam({ name: 'id', type: 'number', description: 'ID del producto' })
  @HttpCode(200)
  async productoPorId(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.productoPorId(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo producto' })
  @ApiResponse({ status: 201, description: 'Producto creado correctamente' })
  @ApiResponse({ status: 400, description: 'Error de validación' })
  @ApiBody({ type: CrearProductoDto })
  @HttpCode(201)
  async crearProducto(@Body() data: CrearProductoDto) {
    return this.productoService.crearProducto(data);
  }

  @Patch('/:id')
  @ApiOperation({ summary: 'Actualizar un producto existente' })
  @ApiResponse({
    status: 200,
    description: 'Producto actualizado correctamente',
  })
  @ApiResponse({ status: 400, description: 'Error de validación' })
  @ApiParam({ name: 'id', type: 'number', description: 'ID del producto' })
  @ApiBody({ type: ActualizarProductoDto })
  @HttpCode(200)
  async actualizarProducto(
    @Body() data: ActualizarProductoDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.productoService.actualizarProducto(id, data);
  }

  @Delete('/:id')
  @ApiOperation({ summary: 'Borrar un producto por ID' })
  @ApiResponse({ status: 200, description: 'Producto borrado correctamente' })
  @ApiResponse({ status: 404, description: 'Producto no encontrado' })
  @ApiParam({ name: 'id', type: 'number', description: 'ID del producto' })
  @HttpCode(200)
  async borrarProducto(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.borrarProducto(id);
  }
}
