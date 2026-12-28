import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { IonIcon } from '@ionic/angular/standalone';
@Component({ selector: 'app-tabs', standalone: true, imports: [RouterOutlet, RouterLink, RouterLinkActive, IonIcon], templateUrl: './app-tabs.component.html', styleUrl: './app-tabs.component.scss' })
export class AppTabsComponent {
  readonly tabs = [
    { label: 'Feed', path: '/feed', icon: 'home-outline' },
    { label: 'Store', path: '/store', icon: 'bag-outline' },
    { label: 'Canchas', path: '/courts', icon: 'grid-outline' },
    { label: 'Mis Equipos', path: '/teams', icon: 'people-outline' },
    { label: 'Perfil', path: '/profile', icon: 'person-outline' },
  ];
}
