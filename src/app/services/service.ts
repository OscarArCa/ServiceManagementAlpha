import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Service as serviceModel} from "../models/service.model";
import {Observable} from "rxjs";
import {AffiliateModel} from "../models/affiliate.model";
import {LogoModel} from "../models/logo.model";
import {Voucher} from "../models/Voucher.model";

@Injectable({
  providedIn: 'root',
})
export class Service {

  private API = 'http://192.168.18.174:3000/api/service';

  constructor(private http: HttpClient) {}

  getServiceList(name: string) {
    return this.http.get<serviceModel[]>(this.API + `/ServiceList/${name}`);
  }

  getServiceById( id : number): Observable<serviceModel> {
    return this.http.get<serviceModel>(`${this.API}/getServiceById/${id}`);
  }

  getServiceByUser( id : number) {
    return this.http.get<serviceModel[]>(`${this.API}/getServiceByUser/${id}`);
  }

  getServiceByName(id: number, name: string) {
    return this.http.get<serviceModel[]>(
      `${this.API}/getServiceByName/${id}/${encodeURIComponent(name)}`
    );
  }

  getAffiliateByService( id : number) {
    return this.http.get<AffiliateModel[]>(`${this.API}/getAffiliateByService/${id}`);
  }

  getNumReportsByService( id : number) {
    return this.http.get<serviceModel[]>(`${this.API}/getNumReportsByService/${id}`);
  }

  getNumAffiliateByService( id : number) {
    return this.http.get<serviceModel[]>(`${this.API}/getNumAffiliateByService/${id}`);
  }

  getServicePublicByFriends( id : number, name: string ) {
    return this.http.get<serviceModel[]>(`${this.API}/getServicePublicByFriends/${id}/${name}`);
  }

  getLogoCategori(){
    return this.http.get<LogoModel[]>(`${this.API}/getLogoCategori`);
  }

  getLogoSubCategori(categoria:string){
    return this.http.get<LogoModel[]>(`${this.API}/getLogoSubCategori/${categoria}`);
  }

  getLogoByCategories(categoria: string, subcategoria: string){
    return this.http.get<LogoModel[]>(`${this.API}/getLogoByCategories/${categoria}/${subcategoria}`);
  }

  createService(data: any) {
    return this.http.post<serviceModel>(`${this.API}/createService`, data);
  }

  Suspender(id: number, validar: boolean) {
    return this.http.patch(
      `${this.API}/Suspender/${id}/${validar}`,{});
  }

  disaffiliate(idS: number, idU: number) {
    return this.http.patch(
      `${this.API}/disaffiliate/${idS}/${idU}`,{});
  }

  setAffiliate(idS: number, idU:number) {
    return this.http.post<serviceModel>(`${this.API}/setAffiliate/${idS}/${idU}`,{});
  }

  generateVoucher(eId : number, rId: number, sId: number, data:any) : Observable<Voucher>{
    return this.http.post<Voucher>(`${this.API}/generateVoucher/${eId}/${rId}/${sId}`, data);
  }

  isRealicePay(ids: number, idu: number) {
    return this.http.get<AffiliateModel[]>(`${this.API}/isRealicePay/${ids}/${idu}`);
  }

  getRouth(){
    return localStorage.getItem("ruta");
  }

  setRouth(routh:string){
    localStorage.setItem('ruta', routh);
  }
}
