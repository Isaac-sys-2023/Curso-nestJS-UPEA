import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ColegiosModule } from './colegios/colegios.module';
import { EstudiantesModule } from './estudiantes/estudiantes.module';
import { MateriasModule } from './materias/materias.module';
import { MateriaEstdiantesModule } from './materia-estdiantes/materia-estdiantes.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: 'postgres', //"mysql",
      host: process.env.POSTGRES_HOST, //"localhost",
      port: parseInt(process.env.POSTGRES_PORT!), //3307,
      username: process.env.POSTGRES_USERNAME, //"postgres",
      password: process.env.POSTGRES_PASSWORD, //"postgres", //"root",
      database: process.env.POSTGRES_DATABASE, //"db_crud",
      autoLoadEntities: true,
      synchronize: true,
      ssl: process.env.POSTGRES_SSL === 'true',
      extra: {
        ssl:
          process.env.POSTGRES_SSL === 'true'
            ? {
                rejectUnauthorized: false,
              }
            : null,
      },
    }),

    ColegiosModule,

    EstudiantesModule,

    MateriasModule,

    MateriaEstdiantesModule,

    UsersModule,

    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
