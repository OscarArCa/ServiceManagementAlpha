import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButtons,
  IonCard,
  IonContent,
  IonHeader, IonImg, IonLabel,
  IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {Router} from "@angular/router";
import {RouterModule} from "@angular/router";
import {Voucher as voucherModel} from "../../models/Voucher.model";
import {Voucher} from "../../services/voucher"
import {interval, of, Subscription, switchMap} from "rxjs";
import {catchError} from "rxjs/operators";

@Component({
  selector: 'app-history-admin',
  templateUrl: './history-admin.page.html',
  styleUrls: ['./history-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, FilterServiceComponent, IonCard, IonImg, IonLabel, IonThumbnail, SearchComponent, RouterModule]
})
export class HistoryAdminPage implements OnInit {

  public vouchers: voucherModel[] = [];
  private voucher = inject(Voucher);

  private nameVoucher: string = "";
  private refreshSub!: Subscription;

  constructor( private router:Router) { }

  ngOnInit() {

    this.cargarDatos();

    this.refreshSub = interval(10000)
      .pipe(
        switchMap(() => {
          if (this.nameVoucher.trim() === "") {
            return this.voucher.getVoucherList( this.nameVoucher).pipe(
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
            this.vouchers = data;
          }
        }
      });
  }

  cargarDatos(){
    this.voucher.getVoucherList( this.nameVoucher ).subscribe({
      next: (data) => {
        this.vouchers = data;
      }
    })
  }

  handleSearch(termino: string) {
    this.nameVoucher = termino.trim();

    if (this.nameVoucher === "") {
      this.cargarDatos();
      return;
    }

    this.voucher.getVoucherList(this.nameVoucher).subscribe({
      next: (data) => {
        this.vouchers = data;
        console.log(`Resultados para "${this.nameVoucher}":`, data.length);
      },
      error: (err) => {
        console.error('Error en la búsqueda:', err);
      }
    });
  }

  clickCard(id: number) {
    this.router.navigate(['/admin/recibo',id]);
  }

}

