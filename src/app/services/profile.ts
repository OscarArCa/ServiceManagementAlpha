import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {HttpClient} from "@angular/common/http";
import {LocationModel} from "../models/location.model";

@Injectable({
  providedIn: 'root',
})
export class Profile {

  private apiUrl = 'http://192.168.18.174:3000/api/profile';

  constructor(private http: HttpClient) {}

  updatePhoto(id: number, file: File): Observable<any> {
    const data = new FormData();
    // SOLO enviamos la imagen
    data.append('fotoPerfil', file);
    // El ID va en la URL (porque el backend usa req.params.id)
    return this.http.put(`${this.apiUrl}/users/photo/${id}`, data);
  }

  editData(id: number, data: any){
    return this.http.put(`${this.apiUrl}/editData/${id}`,data);
  }

  editLocation(data: any){
    return this.http.put(`${this.apiUrl}/editLocation`, data);
  }

  getCountry(): Observable<LocationModel[]> {
    return this.http.get<LocationModel[]>(`${this.apiUrl}/getCountry`);
  }

  getRegion(id:number): Observable<LocationModel[]> {
    return this.http.get<LocationModel[]>(`${this.apiUrl}/getRegion/${id}`);
  }

  getProvincia(id:number): Observable<LocationModel[]> {
    return this.http.get<LocationModel[]>(`${this.apiUrl}/getProvincia/${id}`);
  }

  getDistrito(id:number): Observable<LocationModel[]> {
    return this.http.get<LocationModel[]>(`${this.apiUrl}/getDistrito/${id}`);
  }

}
