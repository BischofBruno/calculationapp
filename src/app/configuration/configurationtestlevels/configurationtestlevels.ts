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
  ];

  selectedLevel: LevelTestConfig | null = null;
  infoMessage: string = '';

  onLevelChange(event: any): void {
    const levelId = Number(event.target.value);
    this.selectedLevel = this.levels.find(l => l.id === levelId) || null;

    if (this.selectedLevel) {
      this.infoMessage = `Operationen: ${this.selectedLevel.Operationen}, Zahlenraum: ${this.selectedLevel.Zahlenraum}, Punkte für Note Vier: ${this.selectedLevel.PunkteNoteVier}, Punkte für Note Sechs: ${this.selectedLevel.PunkteNoteSechs}`;
      this.saveToSessionStorage(this.selectedLevel);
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
