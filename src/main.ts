import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors({
    origin:
      [
        'http://localhost:5173', // Front vue.js
        'https://1385-2605-59c0-1ec5-1c10-509d-9bcf-eca-b663.ngrok-free.app ' //Lien Public NGROK
      ],

    credentials: true,
  });


  const config = new DocumentBuilder()
    .setTitle('API Immobilier')
    .setDescription("Documentation de l'API de la plateforme immobilière")
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('documentation', app, document);

  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
