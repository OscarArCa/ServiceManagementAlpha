export interface AffiliateModel{
  id: number;
  nombres: string;
  apellidos: string;
  email: string;
  pagoRealizado: boolean;
  fotos:{
    id: number;
    tipoFormato: string;
    foto: string;
  }
}
