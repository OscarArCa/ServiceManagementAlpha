import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import {
  IonButtons, IonCard,
  IonContent,
  IonHeader, IonIcon, IonImg, IonLabel,
  IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {addIcons} from "ionicons";
import {helpOutline} from 'ionicons/icons'
import {Service as ServiceModel} from "../../models/service.model";
import {Service} from "../../services/service";
import {interval, of, Subscription, switchMap} from "rxjs";
import {catchError} from "rxjs/operators";

@Component({
  selector: 'app-services-admin',
  templateUrl: './services-admin.page.html',
  styleUrls: ['./services-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FilterServiceComponent, IonButtons, IonMenuButton, SearchComponent, IonCard, IonLabel, IonIcon, IonThumbnail, IonImg, RouterModule]
})
export class ServicesAdminPage implements OnInit, OnDestroy {

  public services: ServiceModel[] = [];
  public typeContainer: string = "";

  private service = inject(Service);
  private router = inject(Router);
  private refreshSub!: Subscription;

  constructor() {
    addIcons({ helpOutline });
  }

  ngOnInit() {
    // 1. ÚNICA CARGA INICIAL: Trae todo al entrar.
    this.cargarDatos();

    // 2. REFRESCO AUTOMÁTICO: Solo si no hay búsqueda activa.
    this.refreshSub = interval(10000)
      .pipe(
        switchMap(() => {
          if (this.typeContainer.trim() === "") {
            return this.service.getServiceList("").pipe(
              catchError(err => {
                console.error('Error en refresco:', err);
                return of([]);
              })
            );
          }
          return of(null);
        })
      ).subscribe({
        next: (data) => {
          if (data) this.services = data;
        }
      });

    // ❌ SE ELIMINÓ la tercera llamada directa que estaba aquí y causaba el 404 inicial.
  }

  /**
   * Carga inicial y restauración de lista completa.
   */
  cargarDatos() {
    this.service.getServiceList("").subscribe({
      next: (data) => {
        this.services = data;
      },
      error: (err) => console.error('Error inicial:', err)
    });
  }

  /**
   * Se ejecuta solo cuando el usuario usa el buscador.
   */
  handleSearch(termino: string) {
    this.typeContainer = termino.trim();

    // Si borra el texto, cargamos todos los servicios
    if (this.typeContainer === "") {
      this.cargarDatos();
      return;
    }

    // Si busca, hacemos la petición con el término
    this.service.getServiceList(this.typeContainer).subscribe({
      next: (data) => {
        this.services = data;
      },
      error: (err) => {
        console.error('Error en búsqueda:', err);
      }
    });
  }

  ngOnDestroy() {
    if (this.refreshSub) {
      this.refreshSub.unsubscribe();
    }
  }

  clickCard(id: number) {
    this.router.navigate(['/admin/detail-service', id]);
  }
}
