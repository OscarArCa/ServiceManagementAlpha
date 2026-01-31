import { Component } from '@angular/core';
import {IonContent} from "@ionic/angular/standalone";
import {MessageBubbleComponent} from "../message-bubble/message-bubble.component";

@Component({
  selector: 'app-message-list',
  templateUrl: './message-list.component.html',
  styleUrls: ['./message-list.component.scss'],
  imports: [
    IonContent,
    MessageBubbleComponent
  ]
})
export class MessageListComponent {

  constructor() { }


}
