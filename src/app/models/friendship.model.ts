export interface FriendShip{
  id: number,
  friendId: number,
  nombres: string,
  apellidos: string,
  email: string,
  dni: string,
  celular: string,
  fotos: {
    id: number,
    tipoFormato: string,
    foto: string
  }
  numReportes: number,
}
