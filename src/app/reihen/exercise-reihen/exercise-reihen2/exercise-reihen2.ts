import { Component, Input, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

interface Aufgabe {
  id: number;
  faktor: number;
  ergebnis: number;
  geloest: boolean;
}

@Component({
  imports: [],
  selector: 'app-exercise-reihen2',
  styleUrl: './exercise-reihen2.scss',
  templateUrl: './exercise-reihen2.html',
})
export class ExerciseReihen2 {
  reihe = signal(1);
  readonly aufgaben = signal<Aufgabe[]>([]);
  readonly ergebnisse = signal<number[]>([]);

  private gezogenesErgebnis: number | null = null;
  
  constructor(private route: ActivatedRoute) {
    const reiheParam = this.route.snapshot.paramMap.get('reihe');
    const reihe = Number(reiheParam);
    this.reihe.set(reihe); // Signal aktualisieren
    this.reihe.set(reihe);
    this.erstelleAufgaben(reihe);
}

  private erstelleAufgaben(reihe: number): void {
    const aufgaben: Aufgabe[] = [];
    const ergebnisse: number[] = [];

    for (let faktor = 1; faktor <= 10; faktor++) {
      aufgaben.push({ id: faktor, faktor, ergebnis: faktor * reihe, geloest: false });
      ergebnisse.push(faktor * reihe);
    }

    // Aufgaben mischen für mehr Herausforderung
    this.ergebnisse.set(ergebnisse);
    this.aufgaben.set(this.mische(aufgaben));
  }

  private mische<T>(array: T[]): T[] {
    return [...array].sort(() => Math.random() - 0.5);
  }

  onDragStart(event: DragEvent, ergebnis: number): void {
    this.gezogenesErgebnis = ergebnis;
    event.dataTransfer?.setData('text/plain', String(ergebnis));
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  meldung = signal<string | null>(null);
  private timer: ReturnType<typeof setTimeout> | undefined;

  zeigeMeldung(text: string): void {
    this.meldung.set(text);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.meldung.set(null), 1000);
  }

  onDrop(event: DragEvent, aufgabe: Aufgabe): void {
    event.preventDefault();
    const ergebnis = this.gezogenesErgebnis ?? Number(event.dataTransfer?.getData('text/plain'));

    if (ergebnis === aufgabe.ergebnis) {
      aufgabe.geloest = true;
      this.aufgaben.update(liste => [...liste]);
      this.ergebnisse.update(pool => pool.filter(e => e !== ergebnis));
      this.zeigeMeldung('Richtig! Gut gemacht.');
    } else {
      this.zeigeMeldung('Falsch! Versuche es noch einmal.');
    }
  }
}

