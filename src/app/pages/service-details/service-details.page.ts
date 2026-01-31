import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons, IonCard,
  IonContent,
  IonHeader, IonImg, IonLabel,
  IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {Router} from "@angular/router";
import {addIcons} from "ionicons";
import {returnUpBackOutline} from "ionicons/icons";

@Component({
  selector: 'app-service-details',
  templateUrl: './service-details.page.html',
  styleUrls: ['./service-details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonMenuButton, IonButton, IonCard, IonImg, IonLabel, IonThumbnail]
})
export class ServiceDetailsPage  {

  constructor(private router: Router) {
    addIcons({returnUpBackOutline})
  }

  btnReturn(){
    this.router.navigate(['/user/services']);
  }

}
