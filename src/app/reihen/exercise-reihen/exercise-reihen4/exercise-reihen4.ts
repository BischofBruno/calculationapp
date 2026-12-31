import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  imports: [ FormsModule, CommonModule ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-exercise-reihen4',
  styleUrl: './exercise-reihen4.scss',
  templateUrl: './exercise-reihen4.html',
})
export class ExerciseReihen4 {
  
  protected readonly rows = [1,2,3,4,5,6,7,8,9,10];
  protected readonly factor = [1,2,3,4,5,6,7,8,9,10];

  protected readonly randomRow = signal<number | undefined>(undefined);
  protected readonly randomFactor = signal<number | undefined>(undefined);
  protected readonly result = signal<number | undefined>(undefined);

  userAnswer: number | null = null;
  feedback = signal('');
  correctCount = signal(0);
  falseCount = signal(0);

  constructor() {
    this.generateTask();
  }

  protected generateTask(): void {
    
    const row = this.getRandomElement(this.rows);
    const fact = this.getRandomElement(this.factor);

    this.randomRow.set(row);
    this.randomFactor.set(fact);

    // Eingabefeld zurücksetzen
    this.userAnswer = null;

    if (row !== undefined && fact !== undefined) {
      this.feedback.set('');
      this.result.set(row * fact);
    } else {
      this.result.set(undefined);
    }
  }

  private getRandomElement<T>(arr: T[]): T | undefined {
    return arr.length ? arr[Math.floor(Math.random() * arr.length)] : undefined;
  }

  checkAnswer() {
    if (this.result() === undefined) return;

    if (this.userAnswer === this.result()) {
      this.correctCount.update(count => count + 1);
      this.generateTask();
      this.feedback.set('Richtig! 🎉');
    } else {
      this.falseCount.update(count => count + 1);
       // Aktuelle Aufgabe speichern, bevor sie überschrieben wird
      const lastRow = this.randomRow();
      const lastFactor = this.randomFactor();
      const lastResult = this.result();

      this.generateTask();
      this.feedback.set(`Falsch. Die letzte Rechnung war ${lastRow} × ${lastFactor} = ${lastResult}.`);
    }
  }
}
  