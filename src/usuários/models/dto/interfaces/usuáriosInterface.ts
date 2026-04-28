import { UsuariosEntity } from "../../../infra/entities/usuarios.Entity";


export interface UsuariosRepositoryInterface {
  listAll(): Promise<UsuariosEntity[]>;
}
