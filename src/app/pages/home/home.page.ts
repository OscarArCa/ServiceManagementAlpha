import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButtons,
  IonCard,
  IonContent,
  IonHeader, IonIcon, IonLabel,
  IonMenuButton,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {NotificationsComponent} from "../../layouts/notifications/notifications.component";
import {Dashboard} from "../../services/dashboard";
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, NotificationsComponent, IonCard, IonIcon, IonLabel]
})
export class HomePage implements OnInit {

  public ds:any;
  private dashboard = inject(Dashboard);

  constructor(private authService: AuthService,) { }

  ngOnInit() {
    this.dashboard.getDashboardUser(Number(this.authService.getUserId())).subscribe({
      next: data => {
        this.ds = data;
      }
    })
  }


}
