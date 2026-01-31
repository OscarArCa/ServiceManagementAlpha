import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonContent,
  IonHeader, IonIcon, IonImg, IonLabel,
  IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {Router} from "@angular/router";
import {RouterModule} from "@angular/router";
import {addIcons} from "ionicons";
import {sendOutline} from "ionicons/icons";

@Component({
  selector: 'app-users-admin',
  templateUrl: './users-admin.page.html',
  styleUrls: ['./users-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FilterServiceComponent, IonButtons, IonMenuButton, SearchComponent, IonCard, IonImg, IonThumbnail, IonLabel, RouterModule, IonButton, IonIcon]
})
export class UsersAdminPage {

  constructor( private router: Router ) {
    addIcons({sendOutline})
  }

  btnAcction(){
    this.router.navigate(['/admin/chat']);
  }

}
