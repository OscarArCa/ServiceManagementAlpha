import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonCard, IonCol,
  IonContent, IonGrid,
  IonHeader,
  IonImg,
  IonLabel, IonMenuButton, IonRow, IonTextarea, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {Router} from "@angular/router";

@Component({
  selector: 'app-user-details-admin',
  templateUrl: './user-details-admin.page.html',
  styleUrls: ['./user-details-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonCard, IonImg, IonLabel, IonMenuButton, IonThumbnail, IonButton, IonTextarea, IonGrid, IonRow, IonCol]
})
export class UserDetailsAdminPage {

  constructor( private router:Router) { }

  btnReturn(){
    this.router.navigate(['/admin/chat']);
  }

}
