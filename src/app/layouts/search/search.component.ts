import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {IonButton, IonCard, IonIcon, IonInput, IonItem, IonSearchbar} from "@ionic/angular/standalone";
import { addIcons } from 'ionicons';
import {trash, searchOutline, reload} from 'ionicons/icons';
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
  imports: [
    IonInput,
    IonButton,
    IonIcon,
    FormsModule
  ]
})
export class SearchComponent {

  public name : string ="";

  @Output() Search = new EventEmitter<string>();
  @Input() pholder : string ="";

  constructor() {
    addIcons({trash, searchOutline})
  }

  btnSearch(){
    this.Search.emit(this.name);

  }

}
