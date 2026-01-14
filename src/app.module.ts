import { Module } from '@nestjs/common';
import { ClientesModule } from './clientes/clientes.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProductosModule } from './productos/productos.module';

@Module({
  imports: [ClientesModule, PrismaModule, ProductosModule],
})
export class AppModule {}
