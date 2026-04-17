import {Component, Input} from '@angular/core';
import {IonButton, IonIcon, IonTextarea} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {sendOutline,documentAttachOutline} from "ionicons/icons";
import {FormsModule} from "@angular/forms";
import {Message} from "../../services/message";

@Component({
  selector: 'app-chat-footer',
  templateUrl: './chat-footer.component.html',
  styleUrls: ['./chat-footer.component.scss'],
  imports: [
    IonButton,
    IonIcon,
    IonTextarea,
    FormsModule
  ]
})
export class ChatFooterComponent {

  public mensaje: string = "";
  @Input() emisor: any;
  @Input() receptor: any;

  constructor( private msgService: Message) {
    addIcons({sendOutline, documentAttachOutline});
  }

  btnSend(){
    this.msgService.setMessage(this.emisor, this.receptor, this.mensaje ).subscribe({
      next: result => {
        console.log(result);
      }
    });
    this.mensaje = '';
    window.location.reload();
  }

}
