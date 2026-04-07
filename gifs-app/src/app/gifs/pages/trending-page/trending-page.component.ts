import { Component, inject } from '@angular/core';
import { GifListComponent } from '../../components/gif-list/gif-list.component';
import { ItemService } from '../../services/item-service';
import { GifsService } from '../../services/gifs.service';

@Component({
  selector: 'app-trending-page.component',
  imports: [GifListComponent],
  templateUrl: './trending-page.component.html'
})
export default class TrendingPageComponent {
  //public itemService = inject(ItemService);
  public gifService = inject(GifsService);
}
