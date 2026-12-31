import { CounterTestLevel } from '../../time/counter-test-level/counter-test-level';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ExerciseTask } from '../../interfaces/exercise-task';
import { FormType } from '../../configuration/form-type';
import { Router } from '@angular/router';

interface LevelTestConfig {
  id: number;
  level: string;
  operation: number;
  summandMin: number;
  summandMax: number;
  minuendMin: number;
  minuendMax: number;
  subtrahendMin: number;
  subtrahendMax: number;
  faktorMin: number;
  faktorMax: number;
  divisorMin: number;
  divisorMax: number;
  Zahlenraum: string;
  Operationen: string;
  PunkteNoteVier: number;
  PunkteNoteSechs: number  
}



@Component({
  imports: [ CounterTestLevel ],
  selector: 'app-exercise-test-levels',
  styleUrl: './exercise-test-levels.scss',
  templateUrl: './exercise-test-levels.html',
})
export class ExerciseTestLevels implements OnInit {
  
  private name!: string;
  private level!: string;
  private operation!: number;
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
  private Operationen!: string;
  private punkteNoteSechs!: number;
  private punkteNoteVier!: number;
  
  
  private task!: ExerciseTask;
  private textfield!: string;
  private resultat!: number;
  private ergebnis!: number;
  private plusPunkte!: number;
  private minusPunkte!: number;
  private actualPunkte!: number;
  private actualCorrect!: number;
  private actualFalse!: number;
  private numberOperation!: number;
  private lastArg1!: number;
	private lastOperand!: string;
	private lastArg2!: number;
  private lastResultat!: number;
  private lastTextfield!: string;
  private feedback!: string
  
  private counterValue!: number;
  
  private actualTaskNumber!: number;
  private punkte!: number;
  private note!: number;
  private aufgaben!: number;
  
  private zahlenraum!: string;

  public meldung!: string;
  public istRichtig!: boolean;

  private valuesResults!: [];
  private selectedLevel: LevelTestConfig | any;

  constructor(
    private router: Router) {
  }

  ngOnInit(): void {
    // Namen aus dem sessionStorage lesen
    this.name = sessionStorage.getItem('name') || '';
  
    // weitere Einstellungen werden zu Beginn auf 0 gesetzt
    this.actualTaskNumber = 0;
    this.actualPunkte = 0;
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.textfield = '';
    this.plusPunkte = 2;
    this.minusPunkte = -1;

    // Level wird ausgelesen
    this.loadLevelFromStorage();

    // erste Aufgabe wird gestellt
    this.createExercise();
  }
  
  // notwendige Werte werden aus LevelTestConfig ausgelesen
  public loadLevelFromStorage(): void {
    const savedData = sessionStorage.getItem('LevelTestConfig');
  if (savedData) {
    this.selectedLevel = JSON.parse(savedData) as LevelTestConfig;

    const level = this.selectedLevel as unknown as Record<string, unknown>;
    const string = (name: string): string => String(level[name] ?? '');
    const number = (name: string): number => Number(level[name] ?? 0);

    // Einzelne Werte abrufen – nur die Namen angeben, nicht den Storage-Zugriff
    this.level = string('Level');
    this.numberOperation = number('operation')
    this.summandMin = number('summandMin');
    this.summandMax = number('summandMax');
    this.minuendMin = number('minuendMin');
    this.minuendMax = number('minuendMax');
    this.subtrahendMin = number('subtrahendMin');
    this.subtrahendMax = number('subtrahendMax');
    this.faktorMin = number('faktorMin');
    this.faktorMax = number('faktorMax');
    this.divisorMin = number('divisorMin');
    this.divisorMax = number('divisorMax');
    this.punkteNoteVier = number('PunkteNoteVier');
    this.punkteNoteSechs = number('PunkteNoteSechs');
    this.Operationen = string('Operationen');
    this.zahlenraum = string('Zahlenraum');
    }
  }
  
  // hier wird die Aufabe erstellt, zuerst Wahl der Operation, dann die Aufgabe per Zufallsgenerator erstellt
  private createExercise() {
      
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
        console.log("Keine Übereinstimmung");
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
      this.actualPunkte = this.actualPunkte + this.plusPunkte;
                
      } else {
        this.actualFalse = this.actualFalse + 1;
        this.actualTaskNumber = this.actualTaskNumber + 1;
        this.actualPunkte = this.actualPunkte + this.minusPunkte;
        }
       
    this.checkResult();
    this.berechnungNote();
    // notwendige Werte werden im sessionStorage gespeichert
    sessionStorage.setItem('erreichte Punkte', JSON.stringify(this.actualPunkte));
    sessionStorage.setItem('aktuelle Nummer', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));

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
  public berechnungNote( ) {
        
    // falls jemand Punkte über Maximum hat, soll Note 6 gelten
    if (this.actualPunkte > this.punkteNoteSechs) {
      this.note = 6;
      // console.log('Note Ber. Typ A: ' + note);
      sessionStorage.setItem('aktuelle Note', JSON.stringify(this.note));
    }
    // falls jemand Punkte unter Null hätte, soll Note 1 gelten
    else if (this.actualPunkte < 1) {
      this.note = 1;
      // console.log('Note Ber. Typ B: ' + note);
      sessionStorage.setItem('aktuelle Note', JSON.stringify(this.note));
    }
    // Punkte unter Punkte für Note sechs, aber über Punkte für Note vier
    else if (this.actualPunkte < this.punkteNoteSechs && this.actualPunkte > this.punkteNoteVier) {
      this.note = (Math.round((this.actualPunkte - this.punkteNoteVier) * 2 / (this.punkteNoteSechs - this.punkteNoteVier) * 10) / 10) + 4;
      // console.log('Note Ber. Typ C: ' + note);
      sessionStorage.setItem('aktuelle Note', JSON.stringify(this.note));
     
    }
    // Punkte unter Punkte für Note vier, aber über 0 Punkte
    else if (this.actualPunkte < this.punkteNoteSechs && this.actualPunkte > 0) {
       this.note = (Math.round((this.actualPunkte * 3 / this.punkteNoteVier) * 10) / 10) + 1;
      // console.log('Note Ber. Typ D: ' + note);
      sessionStorage.setItem('aktuelle Note', JSON.stringify(this.note));
    }
  }
}
