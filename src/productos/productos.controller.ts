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

@Controller('productos')
export class ProductosController {
  constructor(private productoService: ProductosService) {}

  @Get()
  @HttpCode(200)
  async todosProductos() {
    return this.productoService.todosProductos();
  }

  @Get('/:id')
  @HttpCode(200)
  async productoPorId(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.productoPorId(id);
  }

  @Post()
  @HttpCode(201)
  async crearProducto(@Body() data: CrearProductoDto) {
    return this.productoService.crearProducto(data);
  }

  @Patch('/:id')
  @HttpCode(200)
  async actualizarProducto(
    @Body() data: ActualizarProductoDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.productoService.actualizarProducto(id, data);
  }

  @Delete('/:id')
  @HttpCode(200)
  async borrarProducto(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.borrarProducto(id);
  }
}
