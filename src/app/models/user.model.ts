export interface User {
  id: number;
  nombres: string;
  apellidos: string;
  email: string;
  roles: string;
  fechaNacimiento: Date;
  celular: string;
  dni: string;
  password: string;
  numServicios:number;
  fotos:{
    id: number;
    tipo: string;
    tipoFormato: string;
    foto: string;
  }
  ubicacion:{
    id: number;
    direccion: string;
    distrito:{
      id: number;
      nombre: string;
      provincia:{
        id: number;
        nombre: string;
        region:{
          id: number;
          nombre: string;
          pais:{
            id: number;
            nombre: string;
          }
        }
      }
    }
  }
}
