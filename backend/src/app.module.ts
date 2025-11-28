import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432, // Nếu lúc nãy bạn sửa docker thành 5433 thì sửa ở đây nhé
      username: 'admin',
      password: 'admin123',
      database: 'expo_db',
      entities: [],
      synchronize: true, // Tự động tạo bảng khi code thay đổi
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
