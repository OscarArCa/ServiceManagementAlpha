import {Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ActivatedRoute, Router} from "@angular/router";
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
import {ChatFooterComponent} from "../../layouts/chat-footer/chat-footer.component";
import {User} from "../../services/user";
import {Message} from "../../services/message";
import {MessageBubbleComponent} from "../../layouts/message-bubble/message-bubble.component";
import {interval, Subscription, switchMap} from "rxjs";


@Component({
  selector: 'app-chat-admin',
  templateUrl: './chat-admin.page.html',
  styleUrls: ['./chat-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonCard, IonImg, IonLabel, IonMenuButton, IonThumbnail, RouterModule, ChatFooterComponent, MessageBubbleComponent]
})
export class ChatAdminPage implements OnInit, OnDestroy {
  usuario: any;
  message: any;

  public id = this.route.snapshot.paramMap.get('id');
  public fId = this.route.snapshot.paramMap.get('fId');

  private refreshSub!: Subscription;

  constructor( private router: Router, private route: ActivatedRoute, private userService: User, private messageS: Message ) { }

  ngOnInit() {

    this.refreshSub = interval(10000)
      .pipe(
        switchMap(() => this.messageS.getChat(Number(this.id),Number(this.fId)))
      ).subscribe({
        next: (data) => {
          this.message = data;
        },
        error: (err) => console.error('Error al refrescar contenedor:', err)
      });

    if (this.fId) {
      // 2. Llamamos al endpoint de detalle
      this.userService.getByIdHeader(Number(this.fId)).subscribe(data => {
        this.usuario = data; // 3. ¡Ya tienes toda la info del usuario!
      });
    }

    this.messageS.getChat(Number(this.id),Number(this.fId)).subscribe(data => {
      this.message = data;
    })
  }

  ngOnDestroy() {
    if (this.refreshSub) {
      this.refreshSub.unsubscribe();
      console.log('🛑 Intervalo detenido. RAM liberada.');
    }
  }

  btnReturn(){
    this.router.navigate(['/admin/users']);
  }

  btnGoDetails(fId:number){
    this.router.navigate(['/admin/user-details',Number(this.id),fId]);
  }

  protected readonly Number = Number;
  protected readonly Message = Message;
}
