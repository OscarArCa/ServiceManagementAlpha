
export interface Service {
  id: number;
  nombre: string;
  descripcion: string;
  usuario: {
    id: number;
    nombres: string;
    apellidos: string;
  }
  pagoRealizado: boolean;
  naturalezaPago: string;
  reparticionPago: string;
  modalidadPago: string;
  periodoPago: number;
  costoServicio: number;
  porcentaje: number;
  visibilidad: string;
  createdAt: Date;
  logo:{
    id: number;
    tipoFormato: string;
    logo: string;
  }
  totalReports: number;
  totalAfiliate: number;
}
