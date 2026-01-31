import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {Router} from "@angular/router";
import {RouterModule} from "@angular/router";
import {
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
import {MessageListComponent} from "../../layouts/message-list/message-list.component";
import {ChatFooterComponent} from "../../layouts/chat-footer/chat-footer.component";

@Component({
  selector: 'app-chat-admin',
  templateUrl: './chat-admin.page.html',
  styleUrls: ['./chat-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonCard, IonImg, IonLabel, IonMenuButton, IonThumbnail, RouterModule, MessageListComponent, ChatFooterComponent]
})
export class ChatAdminPage {

  constructor( private router: Router ) { }

  btnReturn(){
    this.router.navigate(['/admin/users']);
  }

  btnGoDetails(){
    this.router.navigate(['/admin/user-details']);
  }
}
