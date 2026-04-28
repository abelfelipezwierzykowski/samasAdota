import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsuariosRepositoryInterface } from '../../models/dto/interfaces/usuáriosInterface';
import { UsuariosEntity } from '../entities/usuarios.Entity';

@Injectable()
export class TypeOrmUsuariosRepositoryInterface implements UsuariosRepositoryInterface {
  constructor(
    @InjectRepository(UsuariosEntity)
    private readonly usuariosRepository: Repository<UsuariosEntity>,
  ) {}

  async listAll(): Promise<UsuariosEntity[]> {
    return this.usuariosRepository.find();
  }
}



