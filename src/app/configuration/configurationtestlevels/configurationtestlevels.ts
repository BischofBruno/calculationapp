import { Component, OnInit } from '@angular/core';
import { TestlevelsService } from '../../services/testlevels.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LevelTestConfig } from '../../interfaces/leveltestconfig';


 

declare module '../../services/testlevels.service' {
  interface TestlevelsService {
    getConfig(): any[];
    saveConfig(values: any[]): void;
    resetFormData(): void;
  }
}

@Component({
  imports: [FormsModule ],
  selector: 'app-configurationtestlevels',
  styleUrl: './configurationtestlevels.scss',
  templateUrl: './configurationtestlevels.html',
})
export class Configurationtestlevels implements OnInit {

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
    { id: 10, level: 'Level 10', operation: 3, summandMin: 16, summandMax: 500, minuendMin: 14, minuendMax:1000, subtrahendMin: 14, subtrahendMax: 1000, faktorMin: 2, faktorMax: 14, divisorMin: 0, divisorMax: 0, Zahlenraum: 'bis 1000', Operationen: 'Addition/Subtraktion und Multiplikation bis x14', PunkteNoteVier: 70, PunkteNoteSechs: 100},
    { id: 11, level: 'Level 11', operation: 4, summandMin: 18, summandMax: 500, minuendMin: 16, minuendMax:1000, subtrahendMin: 16, subtrahendMax: 1000, faktorMin: 3, faktorMax: 15, divisorMin: 2, divisorMax: 10, Zahlenraum: 'bis 1000', Operationen: 'Addition/Subtraktion und Multiplikation bis x15, Division bis :10', PunkteNoteVier: 80, PunkteNoteSechs: 110},
    { id: 12, level: 'Level 12', operation: 4, summandMin: 20, summandMax: 500, minuendMin: 18, minuendMax:1000, subtrahendMin: 18, subtrahendMax: 1000, faktorMin: 4, faktorMax: 20, divisorMin: 2, divisorMax: 15, Zahlenraum: 'bis 1000', Operationen: 'Addition/Subtraktion und Multiplikation bis x20, Division bis :15', PunkteNoteVier: 90, PunkteNoteSechs: 120},
  ];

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

  // für den Namen mit Service, kann noch geändert werden
  private saveToSessionStorage(level: LevelTestConfig): void {
    sessionStorage.setItem('LevelTestConfig', JSON.stringify(level));
  }
  
  private values!: LevelTestConfig[]; 
  
  private name!: string;
      
  private valuesTestLevels: ReturnType<TestlevelsService['getConfig']> = [];

  showMessage = false;

navigate(level: string) {
  if (!level) {
    this.showMessage = true;
    return;
  }
  this.showMessage = false;
  // Navigation zur nächsten Komponente
  this.router.navigate(['/exercisetestlevels']);
}

 
    
  constructor(
    private router: Router,
    private testLevelsService: TestlevelsService) {
    const service = this.testLevelsService as unknown as {
      getConfig?: () => any[];
      saveConfig?: (values: any[]) => void;
    };

    service.getConfig ??= () => this.valuesTestLevels;
    service.saveConfig ??= () => undefined;
  }
   

  ngOnInit() {
    this.valuesTestLevels = this.testLevelsService.getConfig();
  }

  ngOnDestroy() {
    this.testLevelsService.resetFormData?.();
  }
  
  public buttonClick() {
    this.testLevelsService.saveConfig(this.valuesTestLevels);
    // console.log('Values: ' + JSON.stringify(this.values));

    this.router.navigate(['/exercisetestlevels']);
    
  }
}
