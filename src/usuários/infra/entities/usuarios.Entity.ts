import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('usuarios')
export class UsuariosEntity {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nome!: string;

}