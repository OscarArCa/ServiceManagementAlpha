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
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {ActivatedRoute, Router} from "@angular/router";
import {User} from "../../services/user";

@Component({
  selector: 'app-user-details-admin',
  templateUrl: './user-details-admin.page.html',
  styleUrls: ['./user-details-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonCard, IonImg, IonLabel, IonMenuButton, IonThumbnail, IonButton, IonTextarea, IonGrid, IonRow, IonCol]
})
export class UserDetailsAdminPage implements OnInit {
  usuarioData: any;
  serviceData: any;
  srvAff: any;

  private id = this.route.snapshot.paramMap.get('id');

  private fId = this.route.snapshot.paramMap.get('fId');

  constructor( private router:Router, private route: ActivatedRoute, private userService: User) { }

  ngOnInit() {



    if (this.fId) {
      this.userService.getUserById(Number(this.fId)).subscribe(data => {
        this.usuarioData = data; // 3. ¡Ya tienes toda la info del usuario!
      });

      this.userService.getServiceByUser(Number(this.fId)).subscribe(data => {
        this.serviceData = data;
      });

      this.userService.getServiceAfiliateByUser(Number(this.fId)).subscribe(data => {
        this.srvAff = data;
      });

    }
  }

  btnSuspender(){
    this.userService.estatusUser(this.usuarioData.id, 1).subscribe({
      next: (res: any) => {
        console.log("Respuesta del servidor:", res.message);
        location.reload();
      }
    });
  }

  btnHabilitar(){
    this.userService.estatusUser(this.usuarioData.id, 0).subscribe({
      next: (res: any) => {
        console.log("Respuesta del servidor:", res.message);
        location.reload();
      }
    });
  }

  btnReturn(){
    this.router.navigate(['/admin/chat', Number(this.id),this.usuarioData.id] );
  }

  protected readonly Number = Number;

}
