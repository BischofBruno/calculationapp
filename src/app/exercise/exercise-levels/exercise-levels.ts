import { Component, OnInit } from '@angular/core';
import { ExerciseTask } from '../../interfaces/exercise-task';
import { Router } from '@angular/router';
import { Timer } from '../../time/timer/timer';


@Component({
  imports: [Timer],
  selector: 'app-exercise-levels',
  styleUrl: './exercise-levels.scss',
  templateUrl: './exercise-levels.html',
})
export class ExerciseLevels implements OnInit {
  private task!: ExerciseTask;
  private textfield!: string;
  private resultat!: number;
  private ergebnis!: number;
  private numberOperation!: number;
  private lastArg1!: number;
	private lastOperand!: string;
	private lastArg2!: number;
  private lastResultat!: number;
  private lastTextfield!: string;
  private feedback!: string
  private name!: string;
  private summandMin!: number;
  private summandMax!: number;
  private minuendMin!: number;
  private minuendMax!: number;
  private subtrahendMin!: number;
  private subtrahendMax!: number;
  private faktorMin!: number;
  private faktorMax!: number;
  private divisorMin!: number;
  private divisorMax!: number;
  private actualTaskNumber!: number;
  private actualCorrect!: number;
  private actualFalse!: number;
  private level!: number;
  private zahlenraum!: string;
  private operationen!: string;

  public meldung!: string;
  public istRichtig!: boolean;

  private valuesResults!: [];

  isSummandValid(): boolean {
  return typeof this.summandMin === 'number' && !Number.isNaN(this.summandMin);
  }
  isMinuendValid(): boolean {
  return typeof this.minuendMin === 'number' && !Number.isNaN(this.minuendMin);
  }
  isSubtrahendValid(): boolean {
  return typeof this.subtrahendMin === 'number' && !Number.isNaN(this.subtrahendMin);
  }
  isFaktorValid(): boolean {
  return typeof this.faktorMin === 'number' && !Number.isNaN(this.faktorMin);
  }
  isDivisorValid(): boolean {
  return typeof this.divisorMin === 'number' && !Number.isNaN(this.divisorMin);
  }

   
  constructor(
    private router: Router) { 
    }

      ngOnInit() {
    this.actualTaskNumber = 0;
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.textfield = '';
    
    
    this.summandMin = parseInt(sessionStorage.getItem('summandMin') ?? '0', 10);
    this.summandMax = parseInt(sessionStorage.getItem('summandMax') ?? '0', 10);
    this.minuendMin = parseInt(sessionStorage.getItem('minuendMin') ?? '0', 10);
    this.minuendMax = parseInt(sessionStorage.getItem('minuendMax') ?? '0', 10);
    this.subtrahendMin = parseInt(sessionStorage.getItem('subtrahendMin') ?? '0', 10);
    this.subtrahendMax = parseInt(sessionStorage.getItem('subtrahendMax') ?? '0', 10);
    this.faktorMin = parseInt(sessionStorage.getItem('faktorMin') ?? '0', 10);
    this.faktorMax = parseInt(sessionStorage.getItem('faktorMax') ?? '0', 10);
    this.divisorMin = parseInt(sessionStorage.getItem('divisorMin') ?? '0', 10);
    this.divisorMax = parseInt(sessionStorage.getItem('divisorMax') ?? '0', 10);
    this.numberOperation = parseInt(sessionStorage.getItem('numberOperation') ?? '0', 10);
    this.level = parseInt(sessionStorage.getItem('level') ?? '0', 10);
    this.operationen = sessionStorage.getItem('operationen') ?? '';
    // entfernt Anführungs- und Schlusszeichen von Strings
    this.operationen = this.operationen.replace(/^"|"$/g, '');
    this.zahlenraum = sessionStorage.getItem('zahlenraum') ?? '';
    this.zahlenraum = this.zahlenraum.replace(/^"|"$/g, '');
   
    this.createExercise();
               
  }
  
  // hier wird die Aufabe erstellt, zuerst Wahl der Operation, dann die Aufgabe per Zufallsgenerator erstellt
  public createExercise() {
      
    // 1 für Addition, 2 für Subtraktion, 3 für Multiplikation 4 für Divsion
    let operation = Math.round(Math.random() * this.numberOperation + 0.5);
   
    // nach Entscheid der Operation zwischen 1 und 4 werden je nach Operation zwei Zufallszahlen gebildet
    // bei der Subtraktion wird verhindert, dass das Resultat negativ wird (könnte noch als Option eingebaut werden )
    // bei der Division wird zuerst der Divisor gebildet, welcher am Ende mit dem Dividenden multipliziert wird, damit es eine Ganzzahl als Ergebnis gibt
    switch (operation) {
      case 1:
      let ersterSummand = Math.round(Math.random() * (this.summandMax - this.summandMin)) + this.summandMin;
      let zweiterSummand = Math.round(Math.random() * (this.summandMax - this.summandMin)) + this.summandMin;
        this.task = new ExerciseTask(ersterSummand, '+', zweiterSummand);
        this.ergebnis = ersterSummand + zweiterSummand;
      break;
      
      case 2:
        let minuend = Math.round(Math.random() * (this.minuendMax - this.minuendMin)) + this.minuendMin;
        let subtrahend = Math.round(Math.random() * (this.subtrahendMax - this.subtrahendMin)) + this.subtrahendMin;
        if (subtrahend > minuend) {
          let zwischenSpeicher = minuend;
          minuend = subtrahend;
          subtrahend = zwischenSpeicher;
        }
        this.task = new ExerciseTask(minuend, '-', subtrahend);
        this.ergebnis = minuend - subtrahend;
      break;
      
      case 3:
        let ersterFaktor = Math.round(Math.random() * (this.faktorMax - this.faktorMin) ) + this.faktorMin;
        let zweiterFaktor = Math.round(Math.random() * (this.faktorMax - this.faktorMin)) + this.faktorMin;
        this.task = new ExerciseTask(ersterFaktor, '*', zweiterFaktor);
        this.ergebnis = ersterFaktor * zweiterFaktor;
      break;
      
      case 4:
        let divisor = Math.round(Math.random() * (this.divisorMax - this.divisorMin)) + this.divisorMin;
        let dividend = Math.round(Math.random() +1 * (this.divisorMax - this.divisorMin)) * divisor; //+1, damit Dividend nicht 0 wird
        this.task = new ExerciseTask(dividend, ':', divisor);
        this.ergebnis = dividend / divisor;
      break;
      
      default:
        alert("Keine Übereinstimmung");
    }
             
  }

  // hier wird nach der Eingabe des Ergebnisses dieses nach click oder Return kontrolliert, die TaskNumber um 1 erhöht, und die nächste Aufgabe aufgerufen
  // es wird ein Feedback gegeben, dies über 1,5 Sekunden, grün bei richtig gelöster Aufgabe, rot bei falsch gelöster Aufgabe
  public buttonClick() {
    this.lastArg1 = this.task.arg1;
	  this.lastOperand = this.task.operand;
	  this.lastArg2 = this.task.arg2;
    this.lastResultat = this.ergebnis;
    this.lastTextfield = this.textfield;
        
    if (parseFloat(this.textfield) === this.ergebnis) {
      this.actualCorrect = this.actualCorrect  + 1;
      this.actualTaskNumber = this.actualTaskNumber + 1;
            
      } else {
        this.actualFalse = this.actualFalse + 1;
        this.actualTaskNumber = this.actualTaskNumber + 1;
        }
    
   
    this.checkResult();
    this.createExercise();
    this.textfield = '';
  }

  checkResult() {
  const eingabe = parseFloat(this.textfield);
  if (isNaN(eingabe)) {
    this.meldung = "Bitte gib eine Zahl ein.";
    return;
  }
  this.istRichtig = (eingabe === this.ergebnis);
  this.meldung = this.istRichtig ? "Richtig gelöst!" : "Leider falsch gelöst.";
}

  public zumResultat() {
    // aktuelle Werte im sessionStorage werden zuerst gelöscht
    // notwendige Werte werden erst am Ende im SessionStorage gespeichert, um bei der Komponente Resultate zu verwenden
    sessionStorage.clear();
    
    sessionStorage.setItem('level', JSON.stringify(this.level));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));

    this.router.navigate(['/resultslevels']);
    
  }
  
}
