import { Module } from '@nestjs/common';
import { ClientesModule } from './clientes/clientes.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProductosModule } from './productos/productos.module';
import { ReservasModule } from './reservas/reservas.module';

@Module({
  imports: [ClientesModule, PrismaModule, ProductosModule, ReservasModule],
})
export class AppModule {}
