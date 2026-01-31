import { Component } from '@angular/core';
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

@Component({
  selector: 'app-services-admin',
  templateUrl: './services-admin.page.html',
  styleUrls: ['./services-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FilterServiceComponent, IonButtons, IonMenuButton, SearchComponent, IonCard, IonLabel, IonIcon, IonThumbnail, IonImg, RouterModule]
})
export class ServicesAdminPage {

  constructor(private router: Router) {
    addIcons({helpOutline})
  }

  clickCard(){
    this.router.navigate(['/admin/detail-service']);
  }

}
