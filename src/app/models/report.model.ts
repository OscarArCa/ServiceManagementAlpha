export interface ReportModel{
  id: number;
  tipo: string;
  motivo: string;
  denunciante:{
    id: number;
    nombres: string;
    apellidos: string;
  }
  denunciado:{
    id: number;
    nombres: string;
    apellidos: string;
    fotos:{
      id: number;
      tipoFormato: string;
      foto: string;
    }
  }
  servicio:{
    id: number;
    nombre: string;
  }
  createdAt: Date;
  numReports: number;
}
