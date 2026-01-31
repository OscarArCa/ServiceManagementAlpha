import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonContent,
  IonHeader,
  IonImg,
  IonLabel, IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {Router} from "@angular/router";

@Component({
  selector: 'app-recibo-admin',
  templateUrl: './recibo-admin.page.html',
  styleUrls: ['./recibo-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonCard, IonImg, IonLabel, IonMenuButton, IonThumbnail, IonButton]
})
export class ReciboAdminPage {

  constructor(private router:Router) { }

  btnReturn(){
    this.router.navigate(['/admin/history']);
  }

}
