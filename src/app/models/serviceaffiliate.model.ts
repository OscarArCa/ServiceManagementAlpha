export interface ServiceAffiliateModel{
  id:number;
  Servicio:{
    id:number;
    nombre:string;
    costoServicio:number;
    usuario:{
      id:number;
      nombres:string;
      apellidos:string;
    }
  }
}
