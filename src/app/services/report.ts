import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {ReportModel} from "../models/report.model";


@Injectable({
  providedIn: 'root',
})
export class Report {
  private API = 'http://192.168.18.174:3000/api/report';

  constructor(private http: HttpClient) {}

  getReportList(nameReport: string): Observable<ReportModel[]> {
    return this.http.get<ReportModel[]>(`${this.API}/getReportList/${nameReport}`);
  }

  getReportById(id:number): Observable<ReportModel> {
    return this.http.get<ReportModel>(`${this.API}/getReportById/${id}`);
  }

  getNumReportsByUser(id:number): Observable<ReportModel> {
    return this.http.get<ReportModel>(`${this.API}/getNumReportsByUser/${id}`);
  }

  setReportUser(emisor: number, receptor: number, motivo: string): Observable<ReportModel> {
    const url = `${this.API}/setReportUser/${emisor}/${receptor}`;
    return this.http.post<ReportModel>(url, { motivo });
  }

  setReportService(emisor: number, receptor: number, servicio: number, motivo: string): Observable<ReportModel> {
    const url = `${this.API}/setReportService/${emisor}/${receptor}/${servicio}`;
    return this.http.post<ReportModel>(url, { motivo });
  }

  resuelto(id:number){
    return this.http.get<ReportModel>(`${this.API}/resuelto/${id}`);
  }
}
