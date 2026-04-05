import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import  type { Character } from '../../../interfaces/character.interfaces';

@Component({
  selector: 'app-character-list',
  imports: [],
  templateUrl: './character-list.html',
})
export class CharacterList {
  characters = input.required<Character[]>();

  listname = input.required<string>();
}
