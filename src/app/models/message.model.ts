export interface MessageModel{
  id: number;
  mensaje: string;
  updatedAt: Date;
  createdAt: Date;
  emisor: {
    id: number;
    nombres: string;
    apellidos: string;
    fotos: {
      id: number;
      tipoFormato: string;
      foto: string;
    }
  }
  receptor: {
    id: number;
    nombres: string;
    apellidos: string;
    fotos: {
      id: number;
      tipoFormato: string;
      foto: string;
    }
  }
}
