import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Clientes } from '@prisma/client';
import { CrearClienteDto } from 'src/DTOs/crearcliente.dto';
import { ActualizarClienteDto } from 'src/DTOs/actualizarcliente.dto';

@Injectable()
export class ClientesService {
  constructor(private prisma: PrismaService) {}

  async todosClientes(): Promise<Clientes[]> {
    return this.prisma.clientes.findMany();
  }

  async clientePorId(id: number): Promise<Clientes> {
    const cliente = await this.prisma.clientes.findUnique({
      where: { id },
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID:${id} no se encuentra`);
    }

    return cliente;
  }

  async crearCliente(data: CrearClienteDto): Promise<Clientes> {
    return this.prisma.clientes.create({
      data: {
        nombre: data.nombre,
        email: data.email,
        activo: data.activo,
      },
    });
  }

  async actualizarCliente(
    id: number,
    data: ActualizarClienteDto,
  ): Promise<Clientes> {
    const cliente = await this.prisma.clientes.findUnique({
      where: { id },
    });

    if (!cliente) {
      throw new NotFoundException(`Cliente con ID:${id} no encontrado`);
    }

    return this.prisma.clientes.update({
      where: { id },
      data,
    });
  }

  async borrarCliente(id: number): Promise<Clientes> {
    try {
      return this.prisma.clientes.delete({
        where: { id },
      });
    } catch (error) {
      throw new NotFoundException(`cliente con Id:${id} no encontrado`);
    }
  }
}
