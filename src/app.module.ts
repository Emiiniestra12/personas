import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PedidoModule } from './pedido/entities/pedido2.module';
import { LikeModule } from './instagram/entities/like.module';
import { PersonaModule } from './personal/entities/persona.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5433,
      username: 'postgres',
      password: 'Megadeth12',
      database: 'practicas',
      synchronize: true,
      autoLoadEntities: true,
      logging: true,
    }),
    PersonaModule,
  
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
