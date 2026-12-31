import { Component, signal } from '@angular/core';
import { RouterModule, RouterLink } from '@angular/router';

@Component({
  imports: [RouterModule, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  features = signal([
    { title: 'Kopfrechnen 1', description: 'Üben - ohne Benotung - mit eigenen Einstellungen', link:'/configurationnormal' },
    { title: 'Kopfrechnen 2', description: 'Üben - mit Benotung - mit eigenen Einstellungen', link: '/configurationtest' },
    { title: 'Levels 1', description: '24 fixe Levels als Auswahl - ohne Benotung', link: '/configurationlevels' },
    { title: 'Levels 2', description: '20 fixe Levels als Auswahl - mit Benotung', link: '/configurationtestlevels' },
    { title: 'Kleines 1x1', description: 'Vier Levels stehen zur Wahl', link: '/menu-reihen' },
  ]);
}
