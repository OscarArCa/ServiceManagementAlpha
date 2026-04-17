import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButtons,
  IonCard,
  IonContent,
  IonHeader,
  IonImg,
  IonLabel, IonMenuButton, IonSegment, IonSegmentButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {Router} from "@angular/router";
import {Voucher as voucherModel} from "../../models/Voucher.model";
import {Voucher} from "../../services/voucher";
import {AuthService} from "../../services/auth.service";
import {interval, of, Subscription, switchMap} from "rxjs";
import {catchError} from "rxjs/operators";

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FilterServiceComponent, IonButtons, IonCard, IonImg, IonLabel, IonMenuButton, IonThumbnail, SearchComponent, IonSegment, IonSegmentButton]
})
export class HistoryPage implements OnInit {

  public vouchers: voucherModel[] = [];
  private voucher = inject(Voucher);

  private refreshSub! : Subscription;
  public typeReques : string = "Realizados";

  public nameVoucher: string = "";

  constructor( private router:Router, private as: AuthService) { }

  private uId= this.as.getUserId();

  ngOnInit() {

    this.cargarDatos();


      console.log(this.typeReques);
      this.refreshSub = interval(10000)
        .pipe(
          switchMap(() => {
            if (this.typeReques === "Realizados") {
              if (this.nameVoucher.trim() === "") {
                return this.voucher.getVoucherListByUser(Number(this.uId), this.nameVoucher).pipe(
                  catchError(err => {
                    console.error('Error en refresco automático:', err);
                    return of([]);
                  })
                );
              }
            }
            else {
              if (this.nameVoucher.trim() === "") {
                return this.voucher.getListPay(Number(this.uId), this.nameVoucher).pipe(
                  catchError(err => {
                    console.error('Error en refresco automático:', err);
                    return of([]);
                  })
                );
              }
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

  cargarDatos() {
    this.vouchers = [];
    if (this.typeReques === "Realizados") {
      this.voucher.getVoucherListByUser(Number(this.uId), this.nameVoucher).subscribe({
        next: (data) => {
            this.vouchers = data;
        },
        error: (err) => console.error('Error cargando datos:', err)
      });
    }else {
      this.voucher.getListPay(Number(this.uId), this.nameVoucher).subscribe({
        next: (data) => {
            this.vouchers = data;
        },
        error: (err) => console.error('Error cargando datos:', err)
      });
    }
  }

  handleSearch(termino: string) {
    this.nameVoucher = termino.trim();

    if (this.nameVoucher === "") {
      this.cargarDatos();
      return;
    }

    if (this.typeReques === "Realizados") {
      this.voucher.getVoucherListByUser(Number(this.uId), this.nameVoucher).subscribe({
        next: (data) => {
          this.vouchers = data;
          console.log(`Resultados para "${this.nameVoucher}":`, data.length);
        },
        error: (err) => {
          console.error('Error en la búsqueda:', err);
        }
      });
    }else {
      this.voucher.getListPay(Number(this.uId), this.nameVoucher).subscribe({
        next: (data) => {
          this.vouchers = data;
          console.log(`Resultados para "${this.nameVoucher}":`, data.length);
        },
        error: (err) => {
          console.error('Error en la búsqueda:', err);
        }
      });
    }

  }

  clickCard(id: number) {
    this.router.navigate(['/user/recibo', id]);
  }
}
