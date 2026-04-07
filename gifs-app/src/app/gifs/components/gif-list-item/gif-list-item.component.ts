import { Component, inject, input } from '@angular/core';
import { Item } from '../../interfaces/item.interfaces';

@Component({
  selector: 'app-gif-list-item',
  imports: [],
  templateUrl: './gif-list-item.component.html',
})
export class GifListItemComponent {
  gifItem = input.required<string>();
}
