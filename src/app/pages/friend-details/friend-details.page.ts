import {Component, OnInit} from '@angular/core';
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
import {ActivatedRoute, Router} from "@angular/router";
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {Friend} from "../../services/friend";
import {User} from "../../services/user";
import {Report} from "../../services/report";

@Component({
  selector: 'app-friend-details',
  templateUrl: './friend-details.page.html',
  styleUrls: ['./friend-details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonCard, IonImg, IonLabel, IonMenuButton, IonThumbnail, IonButton, IonCol, IonGrid, IonRow, IonTextarea]
})
export class FriendDetailsPage implements OnInit {

  friend: any;
  shared: any;
  NumService: any;
  mutual: any;

  constructor( private router:Router, private route: ActivatedRoute, private friendS: User, private fShip: Friend, private rpt: Report) { }

  public id = this.route.snapshot.paramMap.get('id');
  public fId = this.route.snapshot.paramMap.get('fId');

  ngOnInit() {

    if (this.fId) {
      this.friendS.getFriendById(Number(this.id)).subscribe(data => {
        this.friend = data; // 3. ¡Ya tienes toda la info del usuario!
      });

      this.friendS.getSharedServices(Number(this.id),Number(this.fId)).subscribe(data => {
        this.shared = data;
      });

      this.friendS.getNumServiceByUserId(Number(this.fId)).subscribe(data => {
        this.NumService = data;
      });

      this.fShip.getMutualFriends(Number(this.id),Number(this.fId)).subscribe(data => {
        this.mutual = data;
      });
    }
  }

  btnReturn(){

    this.router.navigate(['/user/chat',Number(this.id), Number(this.fId)]);
  }

  btnReport(){
    this.rpt.setReportUser(Number(this.id),Number(this.fId),'Mal servicio').subscribe(data => {
      console.log(data);
    });
  }

  btnBlock(){
    this.fShip.updateStatus(Number(this.id), Number(this.fId), "bloqueado").subscribe({
      next: (res: any) => {
        console.log("Respuesta del servidor:", res.message);
        this.router.navigate(['/user/friends']);
      }
    });
  }

  protected readonly Number = Number;

  protected readonly Friend = Friend;
}
