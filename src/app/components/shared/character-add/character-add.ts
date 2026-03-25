import { Component, output, signal } from '@angular/core';
import { Character } from '../../../interfaces/character.interfaces';

@Component({
  selector: 'app-character-add',
  imports: [],
  templateUrl: './character-add.html',
})
export class CharacterAdd {
  name = signal('');
  power = signal(0);

  newCharacter = output<Character>();

  addCharacter(){
      if(!this.name() || !this.power() || this.power() <= 0) return;
      
      const newCharacter: Character = {
          id: Math.floor(Math.random() * 1000), // Genera un ID aleatorio para el personaje
          name: this.name(),
          power: this.power()
      }

      this.newCharacter.emit(newCharacter);

      this.resetFields();
  }

  resetFields(){
      this.name.set('');
      this.power.set(0);
  }
 }
