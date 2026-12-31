import { Component, OnInit, signal } from '@angular/core';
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
  imports: [ ],
  selector: 'app-configuration-test-levels',
  styleUrl: './configuration-test-levels.scss',
  templateUrl: './configuration-test-levels.html',
})
export class ConfigurationTestLevels implements OnInit {

  constructor(
    private router: Router) { }

    ngOnInit(): void { }

  // hier werden die Levels definiert, welche mit dem Interfac levelconfig.ts verknüpft werden
  levels: LevelTestConfig[] = [
    { id: 1, level: 'Level 1', operation: 2, summandMin: 2, summandMax: 50, minuendMin: 5, minuendMax: 30, subtrahendMin: 1, subtrahendMax: 20, faktorMin: 0, faktorMax: 0, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 100', Operationen: 'Addition/Subtraktion', PunkteNoteVier: 25, PunkteNoteSechs: 50},
    { id: 2, level: 'Level 2', operation: 2, summandMin: 3, summandMax: 60, minuendMin: 5, minuendMax: 30, subtrahendMin: 2, subtrahendMax: 25, faktorMin: 0, faktorMax: 0, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 120', Operationen: 'Addition/Subtraktion', PunkteNoteVier: 30, PunkteNoteSechs: 60},
    { id: 3, level: 'Level 3', operation: 2, summandMin: 5, summandMax: 100, minuendMin: 5, minuendMax: 100, subtrahendMin: 3, subtrahendMax: 50, faktorMin: 0, faktorMax: 0, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 200', Operationen: 'Addition/Subtraktion', PunkteNoteVier: 40, PunkteNoteSechs: 70},
    { id: 4, level: 'Level 4', operation: 3, summandMin: 7, summandMax: 100, minuendMin: 6, minuendMax: 150, subtrahendMin: 5, subtrahendMax: 100, faktorMin: 1, faktorMax: 4, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 200', Operationen: 'Addition/Subtraktion und Multiplikation bis x4', PunkteNoteVier: 40, PunkteNoteSechs: 70},
    { id: 5, level: 'Level 5', operation: 2, summandMin: 8, summandMax: 150, minuendMin: 7, minuendMax: 200, subtrahendMin: 7, subtrahendMax: 120, faktorMin: 0, faktorMax: 0, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 300', Operationen: 'Addition/Subtraktion', PunkteNoteVier: 40, PunkteNoteSechs: 70},
    { id: 6, level: 'Level 6', operation: 3, summandMin: 9, summandMax: 175, minuendMin: 8, minuendMax: 230, subtrahendMin: 8, subtrahendMax: 180, faktorMin: 1, faktorMax: 10, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 350', Operationen: 'Addition/Subtraktion und Multiplikation bis x10', PunkteNoteVier: 50, PunkteNoteSechs: 80},
    { id: 7, level: 'Level 7', operation: 2, summandMin: 10, summandMax: 250, minuendMin: 9, minuendMax: 300, subtrahendMin: 9, subtrahendMax: 200, faktorMin: 1, faktorMax: 10, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 500', Operationen: 'Addition/Subtraktion', PunkteNoteVier: 50, PunkteNoteSechs: 80},
    { id: 8, level: 'Level 8', operation: 3, summandMin: 12, summandMax: 250, minuendMin: 10, minuendMax: 500, subtrahendMin: 10, subtrahendMax: 500, faktorMin: 1, faktorMax: 12, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 500', Operationen: 'Addition/Subtraktion und Multiplikation bis x12', PunkteNoteVier: 50, PunkteNoteSechs: 80},
    { id: 9, level: 'Level 9', operation: 2, summandMin: 15, summandMax: 500, minuendMin: 12, minuendMax: 1000, subtrahendMin: 12, subtrahendMax: 1000, faktorMin: 0, faktorMax: 0, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 1000', Operationen: 'Addition/Subtraktion', PunkteNoteVier: 60, PunkteNoteSechs: 90},
    { id: 10, level: 'Level 10', operation: 3, summandMin: 16, summandMax: 500, minuendMin: 14, minuendMax: 1000, subtrahendMin: 14, subtrahendMax: 1000, faktorMin: 2, faktorMax: 14, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 1000', Operationen: 'Addition/Subtraktion und Multiplikation bis x14', PunkteNoteVier: 70, PunkteNoteSechs: 100},
    { id: 11, level: 'Level 11', operation: 4, summandMin: 18, summandMax: 500, minuendMin: 16, minuendMax: 1000, subtrahendMin: 16, subtrahendMax: 1000, faktorMin: 3, faktorMax: 15, divisorMin: 2, divisorMax: 10, Zahlenraum: 'bis 1000', Operationen: 'Addition/Subtraktion und Multiplikation bis x15, Division bis :10', PunkteNoteVier: 80, PunkteNoteSechs: 110},
    { id: 12, level: 'Level 12', operation: 4, summandMin: 20, summandMax: 500, minuendMin: 18, minuendMax: 1000, subtrahendMin: 18, subtrahendMax: 1000, faktorMin: 4, faktorMax: 20, divisorMin: 2, divisorMax: 15, Zahlenraum: 'bis 1000', Operationen: 'Addition/Subtraktion und Multiplikation bis x20, Division bis :15', PunkteNoteVier: 90, PunkteNoteSechs: 120},
    { id: 13, level: 'Level 13', operation: 2, summandMin: 20, summandMax: 1000, minuendMin: 20, minuendMax: 2000, subtrahendMin: 20, subtrahendMax: 2000, faktorMin: 0, faktorMax: 0, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 2000', Operationen: 'Addition/Subtraktion', PunkteNoteVier: 100, PunkteNoteSechs: 130},
    { id: 14, level: 'Level 14', operation: 3, summandMin: 25, summandMax: 1000, minuendMin: 25, minuendMax: 2000, subtrahendMin: 25, subtrahendMax: 2000, faktorMin: 2, faktorMax: 25, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 2000', Operationen: 'Addition/Subtraktion und Multiplikation bis 25', PunkteNoteVier: 110, PunkteNoteSechs: 140},
    { id: 15, level: 'Level 15', operation: 4, summandMin: 30, summandMax: 1000, minuendMin: 30, minuendMax: 2000, subtrahendMin: 30, subtrahendMax: 2000, faktorMin: 3, faktorMax: 30, divisorMin: 2, divisorMax: 20, Zahlenraum: 'bis 2000', Operationen: 'Addition/Subtraktion und Multiplikation bis x30, Division bis :20', PunkteNoteVier: 110, PunkteNoteSechs: 140},
    { id: 16, level: 'Level 16', operation: 4, summandMin: 40, summandMax: 1000, minuendMin: 40, minuendMax: 2000, subtrahendMin: 40, subtrahendMax: 2000, faktorMin: 3, faktorMax: 35, divisorMin: 2, divisorMax: 30, Zahlenraum: 'bis 2000', Operationen: 'Addition/Subtraktion und Multiplikation bis x35, Division bis :30', PunkteNoteVier: 110, PunkteNoteSechs: 140},
    { id: 17, level: 'Level 17', operation: 2, summandMin: 50, summandMax: 2500, minuendMin: 50, minuendMax: 5000, subtrahendMin: 50, subtrahendMax: 5000, faktorMin: 0, faktorMax: 0, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 5000', Operationen: 'Addition/Subtraktion', PunkteNoteVier: 110, PunkteNoteSechs: 140},
    { id: 18, level: 'Level 18', operation: 4, summandMin: 100, summandMax: 2500, minuendMin: 100, minuendMax: 5000, subtrahendMin: 100, subtrahendMax: 5000, faktorMin: 3, faktorMax: 40, divisorMin: 3, divisorMax: 35, Zahlenraum: 'bis 5000', Operationen: 'Addition/Subtraktion und Multiplikation bis x40, Division bis :35', PunkteNoteVier: 120, PunkteNoteSechs: 160},
    { id: 19, level: 'Level 19', operation: 2, summandMin: 200, summandMax: 5000, minuendMin: 150, minuendMax: 10000, subtrahendMin: 150, subtrahendMax: 10000, faktorMin: 0, faktorMax: 0, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 10000', Operationen: 'Addition/Subtraktion', PunkteNoteVier: 130, PunkteNoteSechs: 170},
    { id: 20, level: 'Level 20', operation: 4, summandMin: 500, summandMax: 5000, minuendMin: 500, minuendMax: 10000, subtrahendMin: 500, subtrahendMax: 10000, faktorMin: 2, faktorMax: 50, divisorMin: 3, divisorMax: 50, Zahlenraum: 'bis 10000', Operationen: 'Addition/Subtraktion und Multiplikation bis x50, Division bis :50', PunkteNoteVier: 150, PunkteNoteSechs: 200},
  ];

  // im ersten Schritt wird der Name eingegeben, danach wird des Feld zum wählen des Levels eingeblendet
  name = '';

  onNameInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.name = input.value;
    // Name im sessionStorage speichern
    sessionStorage.setItem('name', this.name);
  }

  // Level wählen wird eingeblendet, nachdem ein Name eingegeben wurde
  selectedLevel: LevelTestConfig | null = null;
  infoMessage: string = '';

  onLevelChange(event: any): void {

    const levelId = Number(event.target.value);
    this.selectedLevel = this.levels.find(l => l.id === levelId) || null;

    if (this.selectedLevel) {
      this.infoMessage = `Operationen: ${this.selectedLevel.Operationen}, Zahlenraum: ${this.selectedLevel.Zahlenraum}, Punkte für Note Vier: ${this.selectedLevel.PunkteNoteVier}, Punkte für Note Sechs: ${this.selectedLevel.PunkteNoteSechs}`;
      this.saveToSessionStorage(this.selectedLevel);
      // Diese Methode wird aufgerufen, wenn ein Level ausgewählt wird
      } else {
      this.infoMessage = '';
    }
  }

  // kann noch geändert werden
  private saveToSessionStorage(level: LevelTestConfig): void {
    sessionStorage.setItem('LevelTestConfig', JSON.stringify(level));
  }
  
  private values!: LevelTestConfig[]; 
  
  showMessage = false;

  // wird eingeblendet, nachdem ein Level ausgewählt wurde
  navigate(level: string) {
  if (!level) {
    this.showMessage = true;
    return;
  }
  this.showMessage = false;
  // Navigation zur nächsten Komponente
  this.router.navigate(['/exercisetestlevels']);
}
   
  public buttonClick() {
    this.router.navigate(['/exercisetestlevels']); 
  }
}
