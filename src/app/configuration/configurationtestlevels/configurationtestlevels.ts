import { Component, OnInit } from '@angular/core';
import { TestlevelsService } from '../../services/testlevels.service';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';

declare module '../../services/testlevels.service' {
  interface TestlevelsService {
    getConfig(): any[];
    saveConfig(values: any[]): void;
  }
}

@Component({
  imports: [FormsModule],
  selector: 'app-configurationtestlevels',
  styleUrl: './configurationtestlevels.scss',
  templateUrl: './configurationtestlevels.html',
})
export class Configurationtestlevels implements OnInit {
  private name!: string;
      
  private textfield!:  string;
  private resultat!:  number;
  private ergebnis!:  number;
  private actualTaskNumber!:  number;
  private actualCorrect!:  number;
  private actualFalse!:  number;
  private numberOperation!:  number;
  private lastArg1!:  number;
	private lastOperand!:  number;
	private lastArg2!:  number;
  private lastResultat!:  number;
  private lastTextfield!:  string;
  private feedback!:  string;

  private plusPunkte!: number;
  private minusPunkte!: number;
  private punkteNoteSechs!: number;
  private punkteNoteVier!: number;
  
  private summandMin!:  number;
  private summandMax!: number;
  private minuendMin!: number;
  private minuendMax!: number;
  private subtrahendMin!: number;
  private subtrahendMax!: number;
  private faktorMin!: number;
  private faktorMax!: number;
  private divisorMin!: number;
  private divisorMax!: number;

  private zahlenraum!: string;
  private operationen!: string; 
  private level!: number; 
  
  private values: ReturnType<TestlevelsService['getConfig']> = [];
  
    
  constructor(
    private router: Router,
    private testLevelsService: TestlevelsService) {
    const service = this.testLevelsService as unknown as {
      getConfig?: () => any[];
      saveConfig?: (values: any[]) => void;
    };

    service.getConfig ??= () => this.values;
    service.saveConfig ??= () => undefined;
  }
   

  ngOnInit() {
    this.values = this.testLevelsService.getConfig();
    this.plusPunkte = 2;
    this.minusPunkte = -1; 
    
    sessionStorage.setItem('plusPunkte', JSON.stringify(this.plusPunkte));
    sessionStorage.setItem('minusPunkte', JSON.stringify(this.minusPunkte));
  }
  
  public l1()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 2;
    this.summandMin = 2;
    this.summandMax = 50;
    this.minuendMin = 5;
    this.minuendMax = 30;
    this.subtrahendMin = 1;
    this.subtrahendMax = 20;
    this.faktorMin = 0;
    this.faktorMax = 0;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = 'bis 100';
    this.operationen = 'Addition / Subtraktion';
        
    this.punkteNoteVier = 25;
    this.punkteNoteSechs = 50;
    this.level = 1;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));
    
    this.values = this.testLevelsService.getConfig();
          
  }

  public l2()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 2;
    this.summandMin = 3;
    this.summandMax = 60;
    this.minuendMin = 5;
    this.minuendMax = 30;
    this.subtrahendMin = 2;
    this.subtrahendMax = 25;
    this.faktorMin = 0;
    this.faktorMax = 0;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = 'bis 120';
    this.operationen = 'Addition / Subtraktion';

    this.punkteNoteVier = 30;
    this.punkteNoteSechs = 60;
    this.level = 2;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
   
  }

  public l3()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 2;
    this.summandMin = 5;
    this.summandMax = 100;
    this.minuendMin = 5;
    this.minuendMax = 100;
    this.subtrahendMin = 3;
    this.subtrahendMax = 50;
    this.faktorMin = 0;
    this.faktorMax = 0;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = 'bis 200';
    this.operationen = 'Addition / Subtraktion';

    this.punkteNoteVier = 40;
    this.punkteNoteSechs = 70;
    this.level = 3;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l4()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 3;
    this.summandMin = 7;
    this.summandMax = 100;
    this.minuendMin = 6;
    this.minuendMax = 150;
    this.subtrahendMin = 5;
    this.subtrahendMax = 100;
    this.faktorMin = 1;
    this.faktorMax = 4;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = 'bis 200';
    this.operationen = 'Addition / Subtraktion / Multiplikation (bis x4)';

    this.punkteNoteVier = 40;
    this.punkteNoteSechs = 70;
    this.level = 4;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l5()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 2;
    this.summandMin = 8;
    this.summandMax = 150;
    this.minuendMin = 7;
    this.minuendMax = 200;
    this.subtrahendMin = 7;
    this.subtrahendMax = 120;
    this.faktorMin = 0;
    this.faktorMax = 0;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = 'bis 300';
    this.operationen = 'Addition / Subtraktion';

    this.punkteNoteVier = 40;
    this.punkteNoteSechs = 70;
    this.level = 5;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l6()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 3;
    this.summandMin = 9;
    this.summandMax = 175;
    this.minuendMin = 8;
    this.minuendMax = 230;
    this.subtrahendMin = 8;
    this.subtrahendMax = 180;
    this.faktorMin = 1;
    this.faktorMax = 10;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = 'bis 350';
    this.operationen = 'Addition / Subtraktion / Multiplikation (bis x10)';

    this.punkteNoteVier = 50;
    this.punkteNoteSechs = 80;
    this.level = 6;

    
    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l7()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 2;
    this.summandMin = 10;
    this.summandMax = 250;
    this.minuendMin = 9;
    this.minuendMax = 300;
    this.subtrahendMin = 9;
    this.subtrahendMax = 200;
    this.faktorMin = 0;
    this.faktorMax = 0;
    this.divisorMin = 0;
    this.divisorMax = 0; 
    this.zahlenraum = 'bis 500';
    this.operationen = 'Addition / Subtraktion';

    this.punkteNoteVier = 50;
    this.punkteNoteSechs = 80;
    this.level = 7;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l8()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 3;
    this.summandMin = 12;
    this.summandMax = 250;
    this.minuendMin = 10;
    this.minuendMax = 500;
    this.subtrahendMin = 10;
    this.subtrahendMax = 500;
    this.faktorMin = 1;
    this.faktorMax = 12;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = 'bis 500';
    this.operationen = 'Addition / Subtraktion / Multiplikation (bis x12)';

    this.punkteNoteVier = 50;
    this.punkteNoteSechs = 80;
    this.level = 8;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l9()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 2;
    this.summandMin = 15;
    this.summandMax = 500;
    this.minuendMin = 12;
    this.minuendMax = 1000;
    this.subtrahendMin = 12;
    this.subtrahendMax = 1000;
    this.faktorMin = 0;
    this.faktorMax = 0;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = "bis 1'000";
    this.operationen = 'Addition / Subtraktion';

    this.punkteNoteVier = 60;
    this.punkteNoteSechs = 90;
    this.level = 9;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l10()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 3;
    this.summandMin = 16;
    this.summandMax = 500;
    this.minuendMin = 14;
    this.minuendMax = 1000;
    this.subtrahendMin = 14;
    this.subtrahendMax = 1000;
    this.faktorMin = 2;
    this.faktorMax = 14;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum =  "bis 1'000";
    this.operationen = 'Addition / Subtraktion / Multiplikation (bis x14)';

    this.punkteNoteVier = 70;
    this.punkteNoteSechs = 100;
    this.level = 10;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l11()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 4;
    this.summandMin = 18;
    this.summandMax = 500;
    this.minuendMin = 16;
    this.minuendMax = 1000;
    this.subtrahendMin = 16;
    this.subtrahendMax = 1000;
    this.faktorMin = 3;
    this.faktorMax = 15;
    this.divisorMin = 2;
    this.divisorMax = 10;
    this.zahlenraum =  "bis 1'000";
    this.operationen = 'Addition / Subtraktion / Multiplikation (bis x15) / Division (bis :10)';

    this.punkteNoteVier = 80;
    this.punkteNoteSechs = 110;
    this.level = 11;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('divisorMin', JSON.stringify(this.divisorMin));
    sessionStorage.setItem('divisorMax', JSON.stringify(this.divisorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
   
  }

  public l12()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 4;
    this.summandMin = 20;
    this.summandMax = 500;
    this.minuendMin = 18;
    this.minuendMax = 1000;
    this.subtrahendMin = 18;
    this.subtrahendMax = 1000;
    this.faktorMin = 4;
    this.faktorMax = 20;
    this.divisorMin = 2;
    this.divisorMax = 15;
    this.zahlenraum =  "bis 1'000";
    this.operationen = 'Addition / Subtraktion / Multiplikation (bis x20) / Division (bis :15)';

    this.punkteNoteVier = 90;
    this.punkteNoteSechs = 120;
    this.level = 12;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('divisorMin', JSON.stringify(this.divisorMin));
    sessionStorage.setItem('divisorMax', JSON.stringify(this.divisorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l13()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 2;
    this.summandMin = 20;
    this.summandMax = 1000;
    this.minuendMin = 20;
    this.minuendMax = 2000;
    this.subtrahendMin = 20;
    this.subtrahendMax = 2000;
    this.faktorMin = 0;
    this.faktorMax = 0;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum =  "bis 2'000";
    this.operationen = 'Addition / Subtraktion';

    this.punkteNoteVier = 100;
    this.punkteNoteSechs = 130;
    this.level = 13;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l14()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 3;
    this.summandMin = 25;
    this.summandMax = 1000;
    this.minuendMin = 25;
    this.minuendMax = 2000;
    this.subtrahendMin = 25;
    this.subtrahendMax = 2000;
    this.faktorMin = 2;
    this.faktorMax = 25;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = "bis 2'000";
    this.operationen = "Addition / Subtraktion / Multiplikation (bis x25)";

    this.punkteNoteVier = 110;
    this.punkteNoteSechs = 140;
    this.level = 14;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
   
  }

  public l15()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 4;
    this.summandMin = 30;
    this.summandMax = 1000;
    this.minuendMin = 30;
    this.minuendMax = 2000;
    this.subtrahendMin = 30;
    this.subtrahendMax = 2000;
    this.faktorMin = 3;
    this.faktorMax = 30;
    this.divisorMin = 2;
    this.divisorMax = 20;
    this.zahlenraum = "bis 2'000";
    this.operationen = "Addition / Subtraktion / Multiplikation (bis x30) / Division (bis :20)";

    this.punkteNoteVier = 110;
    this.punkteNoteSechs = 140;
    this.level = 15;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('divisorMin', JSON.stringify(this.divisorMin));
    sessionStorage.setItem('divisorMax', JSON.stringify(this.divisorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }

  public l16()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 4;
    this.summandMin = 40;
    this.summandMax = 1000;
    this.minuendMin = 40;
    this.minuendMax = 2000;
    this.subtrahendMin = 40;
    this.subtrahendMax = 2000;
    this.faktorMin = 3;
    this.faktorMax = 35;
    this.divisorMin = 2;
    this.divisorMax = 30;
    this.zahlenraum = "bis 2'000";
    this.operationen = "Addition / Subtraktion / Multiplikation (bis x35) / Division (bis :30)";

    this.punkteNoteVier = 110;
    this.punkteNoteSechs = 140;
    this.level = 16;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('divisorMin', JSON.stringify(this.divisorMin));
    sessionStorage.setItem('divisorMax', JSON.stringify(this.divisorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
   
  }

  public l17()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 2;
    this.summandMin = 50;
    this.summandMax = 2500;
    this.minuendMin = 50;
    this.minuendMax = 5000;
    this.subtrahendMin = 50;
    this.subtrahendMax = 5000;
    this.faktorMin = 0;
    this.faktorMax = 0;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = "bis 5'000";
    this.operationen = "Addition / Subtraktion";

    this.punkteNoteVier = 110;
    this.punkteNoteSechs = 140;
    this.level = 17;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
   
  }

  public l18()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 4;
    this.summandMin = 100;
    this.summandMax = 2500;
    this.minuendMin = 100;
    this.minuendMax = 5000;
    this.subtrahendMin = 100;
    this.subtrahendMax = 5000;
    this.faktorMin = 3;
    this.faktorMax = 40;
    this.divisorMin = 3;
    this.divisorMax = 35;
    this.zahlenraum = "bis 5'000";
    this.operationen = "Addition / Subtraktion / Multiplikation (bis x40) / Division (bis :35)";

    this.punkteNoteVier = 120;
    this.punkteNoteSechs = 160;
    this.level = 18;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('divisorMin', JSON.stringify(this.divisorMin));
    sessionStorage.setItem('divisorMax', JSON.stringify(this.divisorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
   
  }

  public l19()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 2;
    this.summandMin = 200;
    this.summandMax = 5000;
    this.minuendMin = 150;
    this.minuendMax = 10000;
    this.subtrahendMin = 150;
    this.subtrahendMax = 10000;
    this.faktorMin = 0;
    this.faktorMax = 0;
    this.divisorMin = 0;
    this.divisorMax = 0;
    this.zahlenraum = "bis 10'000";
    this.operationen = "Addition / Subtraktion";

    this.punkteNoteVier = 130;
    this.punkteNoteSechs = 170;
    this.level = 19;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));

    this.values = this.testLevelsService.getConfig();
    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));
    
  }

  public l20()   {
    this.actualCorrect = 0;
    this.actualFalse = 0;
    this.actualTaskNumber = 0;
    this.numberOperation = 4;
    this.summandMin = 500;
    this.summandMax = 5000;
    this.minuendMin = 500;
    this.minuendMax = 10000;
    this.subtrahendMin = 500;
    this.subtrahendMax = 10000;
    this.faktorMin = 2;
    this.faktorMax = 50;
    this.divisorMin = 3;
    this.divisorMax = 50;
    this.zahlenraum = "bis 1'000";
    this.operationen = "Addition / Subtraktion / Multiplikation (bis x50) / Division (bis :50)";

    this.punkteNoteVier = 150;
    this.punkteNoteSechs = 200;
    this.level = 20;

    sessionStorage.setItem('actualCorrect', JSON.stringify(this.actualCorrect));
    sessionStorage.setItem('actualFalse', JSON.stringify(this.actualFalse));
    sessionStorage.setItem('actualTaskNumber', JSON.stringify(this.actualTaskNumber));
    sessionStorage.setItem('numberOperation', JSON.stringify(this.numberOperation));
    sessionStorage.setItem('summandMin', JSON.stringify(this.summandMin));
    sessionStorage.setItem('summandMax', JSON.stringify(this.summandMax));
    sessionStorage.setItem('minuendMin', JSON.stringify(this.minuendMin));
    sessionStorage.setItem('minuendMax', JSON.stringify(this.minuendMax));
    sessionStorage.setItem('subtrahendMin', JSON.stringify(this.subtrahendMin));
    sessionStorage.setItem('subtrahendMax', JSON.stringify(this.subtrahendMax));
    sessionStorage.setItem('faktorMin', JSON.stringify(this.faktorMin));
    sessionStorage.setItem('faktorMax', JSON.stringify(this.faktorMax));
    sessionStorage.setItem('divisorMin', JSON.stringify(this.divisorMin));
    sessionStorage.setItem('divisorMax', JSON.stringify(this.divisorMax));
    sessionStorage.setItem('zahlenraum', JSON.stringify(this.zahlenraum));
    sessionStorage.setItem('operationen', JSON.stringify(this.operationen));

    sessionStorage.setItem('punkteNoteVier', JSON.stringify(this.punkteNoteVier));
    sessionStorage.setItem('punkteNoteSechs', JSON.stringify(this.punkteNoteSechs));

    this.values = this.testLevelsService.getConfig();
    
  }
  
  public buttonClick() {
    this.testLevelsService.saveConfig(this.values);
    // console.log('Values: ' + JSON.stringify(this.values));

    this.router.navigate(['/exercisetestlevels']);
    
  }

}

