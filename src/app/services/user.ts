import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {User as userModel} from  "../models/user.model"
import {ServiceByUser} from "../models/servicebyuser.model";
import {Service} from "../models/service.model";
import {ServiceAffiliateModel} from "../models/serviceaffiliate.model";

@Injectable({
  providedIn: 'root',
})
export class User {
  // Asegúrate de que el puerto 3000 coincida con tu server de Express
  private API = 'http://192.168.18.174:3000/api/user';

  constructor(private http: HttpClient) {}

  getListUsers( id: number, nameUser : string): Observable<userModel[]> {
    return this.http.get<userModel[]>(`${this.API}/listUsers/${id}/${nameUser}`);
  }

  getByIdHeader(id: number): Observable<userModel> {
    return this.http.get<userModel>(`${this.API}/getByIdHeader/${id}`);
  }

  getUserById(id: number): Observable<userModel> {
    // Nota la barra "/" después de getByIdHeader
    return this.http.get<userModel>(`${this.API}/getUserById/${id}`);
  }

  getFriendById(id: number): Observable<userModel> {
    return this.http.get<userModel>(`${this.API}/getFriendById/${id}`);
  }

  getServiceByUser(id: number): Observable<ServiceByUser[]> {
    return this.http.get<ServiceByUser[]>(`${this.API}/getServiceByUser/${id}`);
  }

  getSharedServices(id: number, fId: number ): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.API}/${fId}/getSharedServices/${id}`);
  }

  getNumServiceByUserId(id: number ): Observable<userModel[]> {
    return this.http.get<userModel[]>(`${this.API}/getNumServiceByUserId/${id}`);
  }

  getServiceAfiliateByUser(id: number ): Observable<ServiceAffiliateModel[]> {
    return this.http.get<ServiceAffiliateModel[]>(`${this.API}/getServiceAfiliateByUser/${id}`);
  }

  estatusUser(id:number, estado: number){
    return this.http.patch(`${this.API}/estatusUser/${id}/${estado}`, {});
  }
}
