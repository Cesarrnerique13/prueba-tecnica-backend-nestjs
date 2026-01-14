import { Injectable, NotFoundException } from '@nestjs/common';
import { Productos } from '@prisma/client';
import { ActualizarProductoDto } from 'src/DTOs/actualizarproducto.dto';
import { CrearProductoDto } from 'src/DTOs/crearproducto.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProductosService {
  constructor(private prisma: PrismaService) {}

  async todosProductos(): Promise<Productos[]> {
    return this.prisma.productos.findMany();
  }

  async productoPorId(id: number): Promise<Productos> {
    const producto = await this.prisma.productos.findUnique({
      where: { id },
    });

    if (!producto) {
      throw new NotFoundException(
        `El producto con este ID:${id} no se encuentra`,
      );
    }

    return producto;
  }

  async crearProducto(data: CrearProductoDto): Promise<Productos> {
    return this.prisma.productos.create({
      data: {
        nombre: data.nombre,
        precio: data.precio,
      },
    });
  }

  async actualizarProducto(
    id: number,
    data: ActualizarProductoDto,
  ): Promise<Productos> {
    const producto = await this.prisma.productos.findUnique({ where: { id } });
    if (!producto) {
      throw new NotFoundException(`Producto con ID:${id} no encontrado`);
    }

    return this.prisma.productos.update({
      where: { id },
      data,
    });
  }

  async borrarProducto(id: number): Promise<Productos> {
    try {
      return this.prisma.productos.delete({
        where: { id },
      });
    } catch (error) {
      throw new NotFoundException(`Producto con ID:${id} no encontrado`);
    }
  }
}
