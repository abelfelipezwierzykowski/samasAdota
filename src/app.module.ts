import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosEntity } from './usuários/infra/entities/usuarios.Entity';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '9375',
      database: 'samasadota',
      entities: [UsuariosEntity],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([UsuariosEntity]),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
