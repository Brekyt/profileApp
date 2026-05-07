import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Глобальный ValidationPipe — автоматически валидирует все DTO с class-validator
  // whitelist: true — отсекает поля, которых нет в DTO (защита от лишних данных)
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // Разрешаем CORS — иначе браузер заблокирует запросы с фронтенда (другой порт)
  app.enableCors();

  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  console.log(`Backend запущен на http://localhost:${port}`);
}
bootstrap().catch(console.error);
