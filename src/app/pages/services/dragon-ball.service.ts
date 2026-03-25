import { effect, Injectable, signal } from "@angular/core";
import { Character } from "../../interfaces/character.interfaces";

const loadFromLocalStorage = (): Character[] => {
    const data = localStorage.getItem('characters');
    return data ? JSON.parse(data) : [];
}

@Injectable({
    providedIn: "root",
})

export class DragonBallService {
    characters = signal<Character[]>(loadFromLocalStorage());

    addCharacter(character: Character){
        this.characters.update(
            (list) => [...list, character]
        );
    }

    saveToLocalStorage = effect(() => {
        localStorage.setItem('characters', JSON.stringify(this.characters()));
    })
}