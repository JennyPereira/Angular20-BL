import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";

interface MenuOption {
  label: string;
  route: string;
  sublabel: string;
  icon: string;
}

@Component({
  selector: 'app-side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu-options.component.html',
})
export class SideMenuOptionsComponent {
  menuOptions: MenuOption[] = [
    {
      label: 'Trending',
      route: '/dashboard/trending',
      sublabel: 'Gifs populares',
      icon: 'fa-solid fa-chart-line',
    },
    {
      label: 'Buscador',
      route: '/dashboard/search',
      sublabel: 'Buscador gifs',
      icon: 'fa-solid fa-search',
    }
  ]
}
