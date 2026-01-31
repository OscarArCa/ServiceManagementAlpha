import { Component } from '@angular/core';
import {IonButton, IonIcon, IonTextarea} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {sendOutline,documentAttachOutline} from "ionicons/icons";

@Component({
  selector: 'app-chat-footer',
  templateUrl: './chat-footer.component.html',
  styleUrls: ['./chat-footer.component.scss'],
  imports: [
    IonButton,
    IonIcon,
    IonTextarea
  ]
})
export class ChatFooterComponent {

  constructor() {
    addIcons({sendOutline, documentAttachOutline});
  }


}
