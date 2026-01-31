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
import {Router} from "@angular/router";
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";

@Component({
  selector: 'app-friend-details',
  templateUrl: './friend-details.page.html',
  styleUrls: ['./friend-details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonCard, IonImg, IonLabel, IonMenuButton, IonThumbnail, IonButton, IonCol, IonGrid, IonRow, IonTextarea]
})
export class FriendDetailsPage {

  constructor( private router:Router) { }

  btnReturn(){
    this.router.navigate(['/user/chat']);
  }

}
