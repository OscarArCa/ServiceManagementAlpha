import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ActivatedRoute, Router} from "@angular/router";
import {
  IonButton,
  IonButtons, IonCard,
  IonContent,
  IonHeader, IonImg, IonLabel,
  IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar, NavController
} from '@ionic/angular/standalone';
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {Service} from "../../services/service";
import {Service as ServiceModel} from "../../models/service.model";

@Component({
  selector: 'app-detail-service-admin',
  templateUrl: './detail-service-admin.page.html',
  styleUrls: ['./detail-service-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, ButtonBackComponent, IonCard, IonThumbnail, IonImg, IonLabel, IonButton]
})
export class DetailServiceAdminPage implements OnInit {

  service:any;
  affiliate: any;
  NumReport: any;
  NumAffiliate: any;

  constructor( private router: Router, private route: ActivatedRoute, private idService: Service ) {
  }

  ngOnInit() {
    // 1. Capturamos el ID de la URL
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      // 2. Llamamos al endpoint de detalle
      this.idService.getServiceById(Number(id)).subscribe(data => {
        this.service = data; // 3. ¡Ya tienes toda la info del usuario!
      });

      this.idService.getAffiliateByService(Number(id)).subscribe(data => {
        this.affiliate = data;
      })

      this.idService.getNumReportsByService(Number(id)).subscribe(data => {
        this.NumReport = data;
      })

      this.idService.getNumAffiliateByService(Number(id)).subscribe(data => {
        this.NumAffiliate = data;
      })
    }
  }

  btnReturn(){
    this.router.navigate(['/admin/services']);
  }

  btnSuspender(){
    this.idService.Suspender(this.service.id, true).subscribe({
      next: (res: any) => {
        console.log(res);
      }
    })
  }

  protected readonly Service = Service;
}
