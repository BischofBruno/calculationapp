import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-configuration-reihen1',
  styleUrl: './configuration-reihen1.scss',
  templateUrl: './configuration-reihen1.html',
})
export class ConfigurationReihen1 {
  readonly reihen = [1,2,3,4,5,6,7,8,9,10];
  readonly ausgewaehlteReihe = signal(1);

  constructor(private router: Router) {}

  onAuswahl(event: Event): void {
    const wert = (event.target as HTMLSelectElement).value;
    this.ausgewaehlteReihe.set(Number(wert));
  }

  starteUebung(): void {
  this.router.navigate(['/exercise-reihen1', this.ausgewaehlteReihe()]);
  console.log('ausgewählte Reihe', this.ausgewaehlteReihe());
}

}
