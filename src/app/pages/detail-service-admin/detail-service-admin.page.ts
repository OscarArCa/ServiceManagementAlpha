import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {addIcons} from "ionicons";
import {returnUpBackOutline} from "ionicons/icons";
import {Router} from "@angular/router";
import {RouterModule} from "@angular/router";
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

@Component({
  selector: 'app-detail-service-admin',
  templateUrl: './detail-service-admin.page.html',
  styleUrls: ['./detail-service-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, ButtonBackComponent, IonCard, IonThumbnail, IonImg, IonLabel, IonButton]
})
export class DetailServiceAdminPage {

  constructor(private router: Router) {
    addIcons({returnUpBackOutline})
  }

  btnReturn(){
    this.router.navigate(['/admin/services']);
  }

}
