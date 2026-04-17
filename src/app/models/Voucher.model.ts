export interface Voucher {
  id: number;
  monto: number;
  createdAt: string | Date;
  service: {
    id: number;
    nombre: string;
    logo:{
      id: number;
      tipoFormato: string;
      logo: string;
    }
    usuario: {
      id: number;
      nombres: string;
      apellidos: string;
    }
  };
  usuario: {
    id: number;
    nombres: string;
    apellidos: string;
  };
}
