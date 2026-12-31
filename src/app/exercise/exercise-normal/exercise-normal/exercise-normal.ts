import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CoreService } from '../../../services/core.service';
import { ExerciseTask } from '../../../interfaces/exercise-task';
import { FormType } from '../../../configuration/form-type';
import { Timer } from '../../../time/timer/timer';
import { FormsModule } from '@angular/forms'; 

@Component({
  imports: [ Timer, FormsModule ],
  selector: 'app-exercise-normal',
  styleUrl: './exercise-normal.scss',
  templateUrl: './exercise-normal.html',
})

export class ExerciseNormal implements OnInit {
  private task!: ExerciseTask;
  private textfield!: string;
  private resultat!: number;
  private ergebnis!: number;
  private actualTaskNumber!: number;
  private actualCorrect!: number;
  private actualFalse!: number;
  private numberOperation!: number;
  private lastArg1!: number;
	private lastOperand!: string;
	private lastArg2!: number;
  private lastResultat!: number;
  private lastTextfield!: string;
  private feedback!: string;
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
  private name!: string;

  public meldung!: string;
  public istRichtig!: boolean;

  private results!: [];
  
  private values!: FormType[];

  constructor(
    private coreService: CoreService,
    private router: Router,) {}

    ngOnInit() {
    this.values = this.coreService.getConfig();
    this.actualTaskNumber = 0;
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.textfield = '';

    this.name = String(this.values[0].value);
    this.summandMin = Number(this.values[1].value);
    this.summandMax = Number(this.values[2].value);
    this.minuendMin = Number(this.values[3].value);
    this.minuendMax = Number(this.values[4].value);
    this.subtrahendMin = Number(this.values[5].value);
    this.subtrahendMax = Number(this.values[6].value);
    this.faktorMin = Number(this.values[7].value);
    this.faktorMax = Number(this.values[8].value);
    this.divisorMin = Number(this.values[9].value);
    this.divisorMax = Number(this.values[10].value);
    this.numberOperation = Number(this.values[11].value);
        
    this.createExercise();
   }

    
 // hier wird die Aufabe erstellt, zuerst Wahl der Operation, dann die Aufgabe per Zufallsgenerator erstellt
 public createExercise() {
      
  // 1 für Addition, 2 für Subtraktion, 3 für Multiplikation, 4 für Divsion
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
  // es wird ein Feedback gegeben, dies über 1,5 Sekunden, grün bei richtig gelöster Aufgabe, rot bei falsch gelöster Aufgabe
  private buttonClick() {
    this.lastArg1 = this.task.arg1;
	  this.lastOperand = this.task.operand;
	  this.lastArg2 = this.task.arg2;
    this.lastResultat = this.ergebnis;
    this.lastTextfield = this.textfield;

    if (parseFloat(this.textfield) === this.ergebnis) {
      this.actualCorrect = this.actualCorrect  + 1; 
      this.actualTaskNumber = this.actualTaskNumber + 1;
      
            
      } else {
        this.actualTaskNumber = this.actualTaskNumber + 1;
        this.actualFalse = this.actualFalse + 1;
        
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
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    
    this.router.navigate(['/resultsnormal']);
  }
}
