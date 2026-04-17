import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonButton, IonContent, IonIcon, IonImg, IonInput, IonLabel, IonThumbnail} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { AuthService } from "../../services/auth.service";
import {
  arrowForwardCircleOutline
} from 'ionicons/icons';
import {Router, RouterLink} from "@angular/router";

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, IonThumbnail, IonImg, IonInput, IonButton, IonLabel, IonIcon, RouterLink]
})
export class LoginPage {

  email = '';
  password = '';

  public ruta = "/register";

  constructor( private authService: AuthService, private router: Router) {

    addIcons({
      arrowForwardCircleOutline
    });
  }



  onLogin() {

    if (this.email != '' || this.password != '') {

      this.authService.login(this.email, this.password)
        .subscribe({
          next: (res:any) => {
            localStorage.setItem('user', JSON.stringify(res.user));

            if (this.authService.getUserRol() === "admin") {
              this.router.navigate(['/admin/home']);
            }else if(this.authService.getUserRol() === "user"){
              this.router.navigate(['/user/home']);
            }
          },
          error: (err) => {
            console.error(err);
            console.log(this.authService.getUserId());
          }
        });

    }else {
      console.log("Hay uno o mas campos vacios")
    }

  }

}
