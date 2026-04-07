import { Component, inject, input } from '@angular/core';
import { GifListItemComponent } from '../gif-list-item/gif-list-item.component';
import { Item } from '../../interfaces/item.interfaces';
import { ItemService } from '../../services/item-service';

@Component({
  selector: 'app-gif-list',
  imports: [ GifListItemComponent],
  templateUrl: './gif-list.component.html'
})
export class GifListComponent {
//public itemService = inject(ItemService);

  public gifsList = input.required<Item[]>();
}
