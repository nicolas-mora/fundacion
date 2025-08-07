import { Component, input, InputSignal } from '@angular/core';
import { CardData } from '../../interfaces/card-data'

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {
  data: InputSignal<CardData> = input({
    rescuedAge: '',
    rescuedGenre: '',
    rescuedImage: '',
    rescuedName: ''
  });
}
