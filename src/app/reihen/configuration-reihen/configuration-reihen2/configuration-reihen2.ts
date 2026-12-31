import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-configuration-reihen2',
  styleUrl: './configuration-reihen2.scss',
  templateUrl: './configuration-reihen2.html',
})
export class ConfigurationReihen2 {
    readonly reihen = [1,2,3,4,5,6,7,8,9,10];
  readonly ausgewaehlteReihe = signal(1);

  constructor(private router: Router) {}

  onAuswahl(event: Event): void {
    const wert = (event.target as HTMLSelectElement).value;
    this.ausgewaehlteReihe.set(Number(wert));
  }

  starteUebung(): void {
  this.router.navigate(['/exercise-reihen2', this.ausgewaehlteReihe()]);
  console.log('ausgewählte Reihe', this.ausgewaehlteReihe());
}

}
