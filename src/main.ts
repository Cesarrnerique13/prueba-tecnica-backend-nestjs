import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // --- Swagger ---
  const config = new DocumentBuilder()
    .setTitle('Reserva API')
    .setDescription(
      'API de gestión para clientes, productos, reservas y cuotas',
    )
    .setVersion('1.0')
    .addTag('Clientes')
    .addTag('Productos')
    .addTag('Reservas')
    .addTag('Cuotas')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(3000);
  console.log('Application is running on: http://localhost:3000');
}
bootstrap();
