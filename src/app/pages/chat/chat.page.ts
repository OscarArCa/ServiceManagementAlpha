import {Component, OnDestroy, OnInit} from '@angular/core';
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
import { ButtonBackComponent } from "../../layouts/button-back/button-back.component";
import { ChatFooterComponent } from "../../layouts/chat-footer/chat-footer.component";
import { ActivatedRoute, Router } from "@angular/router";
import {Message} from "../../services/message";
import {MessageBubbleComponent} from "../../layouts/message-bubble/message-bubble.component";
import {User} from "../../services/user";
import {interval, Subscription, switchMap} from "rxjs";

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, CommonModule,
    FormsModule, ButtonBackComponent, IonButtons, IonMenuButton,
    IonCard, IonImg, IonLabel, IonThumbnail, ChatFooterComponent, MessageBubbleComponent
  ]
})
export class ChatPage implements OnInit, OnDestroy {

  public friends: any;
  public messages: any;

  constructor(private router: Router, private route: ActivatedRoute, private friend: User, private message: Message) { }

  public id = this.route.snapshot.paramMap.get('id');
  public fId = this.route.snapshot.paramMap.get('fId');

  private refreshSub!: Subscription;


  ngOnInit() {

    this.refreshSub = interval(10000)
      .pipe(
        switchMap(() => this.message.getChat(Number(this.id),Number(this.fId)))
      ).subscribe({
        next: (data) => {
          this.messages = data;
        },
        error: (err) => console.error('Error al refrescar contenedor:', err)
      });

    if (this.fId) {
      this.friend.getFriendById(Number(this.id)).subscribe({
        next: (data) => {
          this.friends = data;
        },
        error: (err) => console.error('Error cargando detalles:', err)
      });
    }

    if (this.id) {
      this.message.getChat(Number(this.id),Number(this.fId)).subscribe({
        next: (data) => {
          this.messages = data;
        },
        error: (err) => console.error('Error cargando detalles:', err)
      });
    }


  }

  ngOnDestroy() {
    if (this.refreshSub) {
      this.refreshSub.unsubscribe();
      console.log('🛑 Intervalo detenido. RAM liberada.');
    }
  }

  btnReturn() {
    this.router.navigate(['/user/friends']);
  }

  btnGoDetails() {
    this.router.navigate(['/user/friend-details',Number(this.id),Number(this.fId)]);
  }

  protected readonly Number = Number;
}
