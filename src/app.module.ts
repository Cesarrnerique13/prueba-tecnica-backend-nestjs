import { Module } from '@nestjs/common';
import { ClientesModule } from './clientes/clientes.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProductosModule } from './productos/productos.module';
import { ReservasModule } from './reservas/reservas.module';
import { CuotasModule } from './cuotas/cuotas.module';

@Module({
  imports: [
    ClientesModule,
    PrismaModule,
    ProductosModule,
    ReservasModule,
    CuotasModule,
  ],
})
export class AppModule {}
