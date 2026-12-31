import { Component, signal } from '@angular/core';
import { RouterModule, RouterLink } from '@angular/router';

@Component({
  imports: [ RouterModule, RouterLink ],
  selector: 'app-menu-reihen',
  styleUrl: './menu-reihen.scss',
  templateUrl: './menu-reihen.html',
})
export class MenuReihen {
  features = signal([
    { title: 'Level 1', description1: 'Wahl zwischen 1er bis 10er Reihe', description2: 'Aufgabenstellung: regelmässige Reihenfolge', link: '/configurationreihen1' },
    { title: 'Level 2', description1: 'Wahl zwischen 1er bis 10er Reihe', description2: 'Aufgabenstellung: zufällige Reihenfolge', link: '/configurationreihen2' },
    { title: 'Level 3', description1: 'Wahl zwischen 1er bis 10er Reihe', description2: 'Aufgabenstellung zufällig', link: '/exercisereihen3' },
    { title: 'Level 4', description1: 'Zufällige Wahl der Reihe', description2: 'Aufgabenstellung zufällig', link: '/exercisereihen4' },
  ]);
}
