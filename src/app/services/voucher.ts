import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {Voucher as voucherModel} from '../models/Voucher.model';
@Injectable({
  providedIn: 'root',
})
export class Voucher {

  private API= 'http://192.168.18.174:3000/api/voucher';

  constructor(private http: HttpClient) {

  }

  getVoucherList(nameVoucher: string){
    return this.http.get<voucherModel[]>(`${this.API}/getVoucherList/${nameVoucher}`);
  }

  getVoucherListByUser(id: number, nameVoucher: string){
    return this.http.get<voucherModel[]>(`${this.API}/getVoucherListByUser/${id}/${nameVoucher}`);
  }

  getVoucherById(id: number){
    return this.http.get<voucherModel[]>(`${this.API}/getVoucherById/${id}`);
  }

  getListPay(id: number, nameVoucher: string){
    return this.http.get<voucherModel[]>(`${this.API}/getListPay/${id}/${nameVoucher}`);
  }
}
