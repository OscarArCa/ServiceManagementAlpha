import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButtons,
  IonCard,
  IonContent,
  IonHeader, IonImg, IonLabel,
  IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {ChatFooterComponent} from "../../layouts/chat-footer/chat-footer.component";
import {MessageListComponent} from "../../layouts/message-list/message-list.component";
import {Router} from "@angular/router";

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonMenuButton, IonCard, IonImg, IonLabel, IonThumbnail, ChatFooterComponent, MessageListComponent]
})
export class ChatPage {

  constructor( private router: Router ) { }

  btnReturn(){
    this.router.navigate(['/user/friends']);
  }

  btnGoDetails(){
    this.router.navigate(['/user/friend-details']);
  }

}
