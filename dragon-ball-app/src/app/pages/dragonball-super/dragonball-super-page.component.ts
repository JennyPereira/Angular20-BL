import { Component, inject, signal} from '@angular/core';
import { CharacterList } from "../../components/shared/character-list/character-list";
import { CharacterAdd } from '../../components/shared/character-add/character-add';
import { Character } from '../../interfaces/character.interfaces';
import { DragonBallService } from '../../services/dragon-ball.service';

@Component({
    templateUrl: './dragonball-super-page.component.html',
    imports: [CharacterList, CharacterAdd]
})

export class DragonballSuperPagecomponent{
    public dragonBallServices = inject(DragonBallService);

}