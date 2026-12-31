import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { TestService } from '../../services/test.service';
import { ExerciseTask } from '../../interfaces/exercise-task';
import { FormType } from '../../configuration/form-type';
import { Counter } from '../../time/counter/counter';
import { FormsModule } from '@angular/forms'; 

@Component({
  imports: [ Counter, FormsModule],
  selector: 'app-exercise-test',
  styleUrl: './exercise-test.scss',
  templateUrl: './exercise-test.html',
})

export class ExerciseTest implements OnInit, OnDestroy {
  private task!: ExerciseTask;
  private textfield!: string;
  private resultat!: number;
  private ergebnis!: number;
  private plusPunkte!: number;
  private minusPunkte!: number;
  private actualPunkte!: number;
  private numberOperation!: number;
  private lastArg1!: number;
	private lastOperand!: string;
	private lastArg2!: number;
  private lastResultat!: number;
  private lastTextfield!: string;
  private feedback!: string
  private name!: string;
  private counter!: number;
  private punkteNoteSechs!: number;
  private punkteNoteVier!: number;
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
  private punkte!: number;
  private note!: number;
  private actualCorrect!: number;
  private actualFalse!: number;

  public meldung!: string;
  public istRichtig!: boolean;

  private valuesTest!: FormType[]; 
  
  private results!: [];

  constructor(
    private router: Router,
    private testService: TestService) {  }
   
    ngOnInit() {
      this.valuesTest = this.testService.getConfig();
      this.actualTaskNumber = 0;
      this.actualCorrect = 0;
      this.actualFalse = 0;
      this.actualPunkte = 0;
      this.plusPunkte = 0;
      this.minusPunkte = 0;
      this.punkteNoteSechs = 0;
      this.punkteNoteVier = 0;
      this.textfield = '';
      
        
      this.counter = Number(this.valuesTest[0].value)*60;
      this.name = String(this.valuesTest[1].value);
      this.plusPunkte = Number(this.valuesTest[2].value);
      this.minusPunkte = Number(this.valuesTest[3].value);
      this.punkteNoteSechs = Number(this.valuesTest[4].value);
      this.punkteNoteVier = Number(this.valuesTest[5].value);
      this.summandMin = Number(this.valuesTest[6].value);
      this.summandMax = Number(this.valuesTest[7].value);
      this.minuendMin = Number(this.valuesTest[8].value);
      this.minuendMax = Number(this.valuesTest[9].value);
      this.subtrahendMin = Number(this.valuesTest[10].value);
      this.subtrahendMax = Number(this.valuesTest[11].value);
      this.faktorMin = Number(this.valuesTest[12].value);
      this.faktorMax = Number(this.valuesTest[13].value);
      this.divisorMin = Number(this.valuesTest[14].value);
      this.divisorMax = Number(this.valuesTest[15].value);
      this.numberOperation = Number(this.valuesTest[16].value);
   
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
  // zudem werden je nachdem Pluspunkte oder Minuspunkte verrechnet und die aktuelle Note neu berechnet
  // es wird ein Feedback gegeben
  public buttonClick() {
    this.lastArg1 = this.task.arg1;
	  this.lastOperand = this.task.operand;
	  this.lastArg2 = this.task.arg2;
    this.lastResultat = this.ergebnis;
    this.lastTextfield = this.textfield;
        
    if (parseFloat(this.textfield) === this.ergebnis) {
      this.actualCorrect = this.actualCorrect  + 1; 
      this.actualTaskNumber = this.actualTaskNumber + 1;
      this.actualPunkte = this.actualPunkte + this.plusPunkte;
            
      } else {
         this.actualTaskNumber = this.actualTaskNumber + 1;
        this.actualFalse = this.actualFalse + 1;
        this.actualPunkte = this.actualPunkte - this.minusPunkte;
      }
   
    this.checkResult();
    this.berechnungNote();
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

  // hiermit wird die aktuelle Note berechnet
  private berechnungNote( ) {
       
    // falls jemand Punkte über Maximum hat, soll Note 6 gelten
    if (this.actualPunkte > this.punkteNoteSechs) {
      this.note = 6;
    }
    // falls jemand Punkte unter Null hätte, soll Note 1 gelten
    else if (this.actualPunkte < 1) {
      this.note = 1;
    
    }
    // Punkte unter Punkte für Note sechs, aber über Punkte für Note vier
    else if (this.actualPunkte < this.punkteNoteSechs && this.actualPunkte > this.punkteNoteVier) {
      this.note = (Math.round((this.actualPunkte - this.punkteNoteVier) * 2 / (this.punkteNoteSechs - this.punkteNoteVier) * 10) / 10) + 4;
         
    }
    // Punkte unter Punkte für Note vier, aber über 0 Punkte
    else if (this.actualPunkte < this.punkteNoteSechs && this.actualPunkte > 0) {
       this.note = (Math.round((this.actualPunkte * 3 / this.punkteNoteVier) * 10) / 10) + 1;
    }
  }

    ngOnDestroy () {
    //  sessionStorage.clear();
      sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
      sessionStorage.setItem('punkte', JSON.stringify(this.actualPunkte));
      sessionStorage.setItem('note', JSON.stringify(this.note));
      sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
      sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
  }
}

