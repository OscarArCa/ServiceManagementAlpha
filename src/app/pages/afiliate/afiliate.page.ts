import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButtons,
  IonCard,
  IonContent,
  IonHeader,
  IonIcon,
  IonImg, IonLabel, IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {Router} from "@angular/router";
import {addIcons} from "ionicons";
import {helpOutline} from "ionicons/icons";

@Component({
  selector: 'app-afiliate',
  templateUrl: './afiliate.page.html',
  styleUrls: ['./afiliate.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FilterServiceComponent, IonButtons, IonCard, IonIcon, IonImg, IonLabel, IonMenuButton, IonThumbnail, SearchComponent]
})
export class AfiliatePage {

  constructor(private router: Router) {
    addIcons({helpOutline})
  }

  clickCard(){
    this.router.navigate(['/user/service-details']);
  }

}
