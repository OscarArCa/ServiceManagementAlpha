import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons, IonCard,
  IonContent,
  IonHeader, IonImg,
  IonLabel,
  IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {Router} from "@angular/router";

@Component({
  selector: 'app-report-details-admin',
  templateUrl: './report-details-admin.page.html',
  styleUrls: ['./report-details-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonMenuButton, IonLabel, IonCard, IonImg, IonThumbnail, IonButton]
})
export class ReportDetailsAdminPage {

  constructor( private router:Router ) { }

  btnReturn(){
    this.router.navigate(['/admin/reports']);
  }

}
