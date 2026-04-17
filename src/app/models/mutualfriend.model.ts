export interface MutualfriendModel {
  id: number;
  nombres: string;
  apellidos: string;
  email: string;
  fotos: {
    id: number;
    tipoFormato: string;
    foto: string;
  }
}
