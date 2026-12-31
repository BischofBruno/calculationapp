import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';



@Component({
  imports: [ FormsModule, CommonModule ],
  selector: 'app-exercise-reihen3',
  styleUrl: './exercise-reihen3.scss',
  templateUrl: './exercise-reihen3.html',
})
export class ExerciseReihen3 {
  rows = [1,2,3,4,5,6,7,8,9,10];
  
  selectedRow = signal<number | null>(null);
  factor = signal(0);
  userAnswer: number | null = null;
  feedback = signal('');
  correctCount = signal(0);
  falseCount = signal(0);
  
  expectedResult = () => (this.selectedRow() ?? 0) * this.factor();
  
  onRowSelected(value: number | null) {
    this.selectedRow.set(value);
    this.newTask();
  }
  
  newTask() {
    // Aufgabe erst stellen, nachdem eine Reihe gewählt ist
    if (this.selectedRow() === null) {
      this.factor.set(0);
      this.feedback.set('');
      return;
    }
    this.factor.set(Math.floor(Math.random() * 10) + 1);
    this.userAnswer = null;
    this.feedback.set('');
  }
  
  checkAnswer() {
    // Antwort erst kontrollieren, nachdem eine Reihe gewählt ist
    if (this.selectedRow() === null) return;
    
    if (this.userAnswer === this.expectedResult()) {
      this.correctCount.update(count => count + 1);
      this.newTask();
      this.feedback.set('Richtig! 🎉');
    } else {
      this.newTask();
      this.falseCount.update(count => count + 1);
       // Aktuelle Aufgabe speichern, bevor sie überschrieben wird
      const lastRow = this.selectedRow();
      const lastFactor = this.factor();
      const lastResult = this.expectedResult();

      this.newTask();
      this.feedback.set(`Falsch. Die letzte Rechnung war ${lastRow} × ${lastFactor} = ${lastResult}.`);
    }
  }
}