import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonContent,
  IonHeader, IonLabel,
  IonMenuButton,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {Router} from "@angular/router";
import {ReportModel} from "../../models/report.model";
import {Report} from "../../services/report";
import {interval, of, Subscription, switchMap} from "rxjs";
import {catchError} from "rxjs/operators";

@Component({
  selector: 'app-reports-admin',
  templateUrl: './reports-admin.page.html',
  styleUrls: ['./reports-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FilterServiceComponent, IonButtons, IonMenuButton, SearchComponent, IonCard, IonLabel, IonButton]
})
export class ReportsAdminPage implements OnInit {

  public reports: ReportModel[] = [];
  private report = inject(Report);

  private nameReport: string = "";

  private refreshSub! : Subscription;

  constructor( private router:Router) { }

  ngOnInit() {

    this.cargarDatos();

    this.refreshSub = interval(10000)
      .pipe(
        switchMap(() => {
          if (this.nameReport.trim() === "") {
            return this.report.getReportList( this.nameReport).pipe(
              catchError(err => {
                console.error('Error en refresco automático:', err);
                return of([]);
              })
            );
          }
          return of(null);
        })
      ).subscribe({
        next: (data) => {
          if (data) {
            this.reports = data;
          }
        }
      });
  }

  cargarDatos(){
    this.report.getReportList( this.nameReport ).subscribe({
      next: (data) => {
        this.reports = data;
      }
    })
  }

  handleSearch(termino: string) {
    this.nameReport = termino.trim();

    if (this.nameReport === "") {
      this.cargarDatos();
      return;
    }

    this.report.getReportList(this.nameReport).subscribe({
      next: (data) => {
        this.reports = data;
        console.log(`Resultados para "${this.nameReport}":`, data.length);
      },
      error: (err) => {
        console.error('Error en la búsqueda:', err);
      }
    });
  }

  btnClick(id: number, reportadoId: number) {
    this.router.navigate(['/admin/report-details',id],{
      state: {reportadoId}
    });
  }

}
