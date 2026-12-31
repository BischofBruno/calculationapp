import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [],
  selector: 'app-configuration-levels',
  styleUrl: './configuration-levels.scss',
  templateUrl: './configuration-levels.html',
})
export class ConfigurationLevels implements OnInit {
  public textfield!: string;
  public resultat!: number;
  public ergebnis!: number;
  public numberOperation!: number;
  public arg1!: number;
  public arg2!: number;
  public lastArg1!: number;
	public lastOperand!: string;
	public lastArg2!: number;
  public lastResultat!: number;
  public lastTextfield!: string;
  public feedback!: string;
  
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

  private zahlenraum!: string;
  private operationen!: string;
  private level!: number;

  // Diese Methode wird aufgerufen, wenn ein Level ausgewählt wird
  onlevel(level: number) {
    this.level = level;
  }   
  
  constructor(
    private router: Router) { }

  ngOnInit()  { 
    
   }
  

  public l1()   {
    this.level = 1;
    this.numberOperation = 1;
    this.summandMin = 1;
    this.summandMax = 5;
    this.zahlenraum = 'bis 10';
    this.operationen = 'Addition';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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

  }

  public l2()   {
    this.level = 2;
    this.numberOperation = 1;
    this.summandMin = 3;
    this.summandMax = 10;
    this.zahlenraum = 'bis 20';
    this.operationen = 'Addition';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l3()   {
    this.level = 3;
    this.numberOperation = 2;
    this.summandMin = 1;
    this.summandMax = 30;
    this.minuendMin = 1;
    this.minuendMax = 30;
    this.subtrahendMin = 1;
    this.subtrahendMax = 14;
    this.zahlenraum = 'bis 30';
    this.operationen = 'Addition und Subtraktion';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l4()   {
    this.level = 4;
    this.numberOperation = 2;
    this.summandMin = 4;
    this.summandMax = 25;
    this.minuendMin = 2;
    this.minuendMax = 50;
    this.subtrahendMin = 2;
    this.subtrahendMax = 50;
    this.zahlenraum = 'bis 50';
    this.operationen = 'Addition und Subtraktion';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l5()   {
    this.level = 5;
    this.numberOperation = 2;
    this.summandMin = 3;
    this.summandMax = 100;
    this.minuendMin = 3;
    this.minuendMax = 100;
    this.subtrahendMin = 3;
    this.subtrahendMax = 34;
    this.zahlenraum = 'bis 100';
    this.operationen = 'Addition und Subtraktion';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l6()   {
    this.level = 6;
    this.numberOperation = 3;
    this.summandMin = 6;
    this.summandMax = 50;
    this.minuendMin = 4;
    this.minuendMax = 100;
    this.subtrahendMin = 4;
    this.subtrahendMax = 100;
    this.faktorMin = 1;
    this.faktorMax = 8;
    this.zahlenraum = 'bis 100';
    this.operationen = 'Addition, Subtraktion und Multiplikation (bis mal 8)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l7()   {
    this.level = 7;
    this.numberOperation = 2;
    this.summandMin = 6;
    this.summandMax = 100;
    this.minuendMin = 5;
    this.minuendMax = 200;
    this.subtrahendMin = 5;
    this.subtrahendMax = 200;
    this.zahlenraum = 'bis 200';
    this.operationen = 'Addition und Subtraktion';

    sessionStorage.setItem('level', JSON.stringify(this.level)); 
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
  }

  public l8()   {
    this.level = 8;
    this.numberOperation = 3;
    this.summandMin = 7;
    this.summandMax = 100;
    this.minuendMin = 6;
    this.minuendMax = 200;
    this.subtrahendMin = 6;
    this.subtrahendMax = 200;
    this.faktorMin = 1;
    this.faktorMax = 8;
    this.zahlenraum = 'bis 200';
    this.operationen = 'Addition, Subtraktion und Multiplikation (bis mal 8)';
     
    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l9()   {
    this.level = 9;
    this.numberOperation = 2;
    this.summandMin = 8;
    this.summandMax = 25;
    this.minuendMin = 7;
    this.minuendMax = 250;
    this.subtrahendMin = 7;
    this.subtrahendMax = 250;
    this.zahlenraum = 'bis 250';
    this.operationen = 'Addition und Subtraktion';

    sessionStorage.setItem('level', JSON.stringify(this.level)); 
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
  }

  public l10()   {
    this.level = 10;
    this.numberOperation = 3;
    this.summandMin = 9;
    this.summandMax = 125;
    this.minuendMin = 8;
    this.minuendMax = 250;
    this.subtrahendMin = 8;
    this.subtrahendMax = 250;
    this.faktorMin = 1;
    this.faktorMax = 12;
    this.zahlenraum = 'bis 250';
    this.operationen = 'Addition, Subtraktion und Multiplikation (bis mal 12)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l11()   {
    this.level = 11;
    this.numberOperation = 2;
    this.summandMin = 10;
    this.summandMax = 250;
    this.minuendMin = 9;
    this.minuendMax = 500;
    this.subtrahendMin = 9;
    this.subtrahendMax = 500;
    this.zahlenraum = 'bis 500';
    this.operationen = 'Addition und Subtraktion';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l12()   {
    this.level = 12;
    this.numberOperation = 3;
    this.summandMin = 12;
    this.summandMax = 250;
    this.minuendMin = 10;
    this.minuendMax = 500;
    this.subtrahendMin = 10;
    this.subtrahendMax = 500;
    this.faktorMin = 1;
    this.faktorMax = 15;
    this.zahlenraum = 'bis 500';
    this.operationen = 'Addition, Subtraktion und Multiplikation (bis mal 15)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l13()   {
    this.level = 13;
    this.numberOperation = 2;
    this.summandMin = 15;
    this.summandMax = 500;
    this.minuendMin = 12;
    this.minuendMax = 1000;
    this.subtrahendMin = 12;
    this.subtrahendMax = 1000;
    this.zahlenraum = 'bis 1000';
    this.operationen = 'Addition und Subtraktion';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l14()   {
    this.level = 14;
    this.numberOperation = 3;
    this.summandMin = 16;
    this.summandMax = 500;
    this.minuendMin = 14;
    this.minuendMax = 1000;
    this.subtrahendMin = 14;
    this.subtrahendMax = 1000;
    this.faktorMin = 2;
    this.faktorMax = 10;
    this.zahlenraum = 'bis 1000';
    this.operationen = 'Addition, Subtraktion und Multiplikation (bis mal 10)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l15()   {
    this.level = 15;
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
    this.zahlenraum = 'bis 1000';
    this.operationen = 'Addition, Subtraktion, Multiplikation (bis mal 15) und Division (bis durch 10)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l16()   {
    this.level = 16;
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
    this.zahlenraum = 'bis 1000';
    this.operationen = 'Addition, Subtraktion, Multiplikation (bis mal 20) und Division (bis durch :15)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l17()   {
    this.level = 17;
    this.numberOperation = 2;
    this.summandMin = 20;
    this.summandMax = 1000;
    this.minuendMin = 20;
    this.minuendMax = 2000;
    this.subtrahendMin = 20;
    this.subtrahendMax = 2000;
    this.zahlenraum = 'bis 2000';
    this.operationen = 'Addition und Subtraktion';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l18()   {
    this.level = 18;
    this.numberOperation = 3;
    this.summandMin = 25;
    this.summandMax = 1000;
    this.minuendMin = 25;
    this.minuendMax = 2000;
    this.subtrahendMin = 25;
    this.subtrahendMax = 2000;
    this.faktorMin = 2;
    this.faktorMax = 25;
    this.zahlenraum = 'bis 2000';
    this.operationen = 'Addition,  Subtraktion und Multiplikation (bis mal 25)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l19()   {
    this.level = 19;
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
    this.zahlenraum = 'bis 2000';
    this.operationen = 'Addition, Subtraktion, Multiplikation (bis mal 30) und Division (bis durch 20)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l20()   {
    this.level = 20;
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
    this.zahlenraum = 'bis 2000';
    this.operationen = 'Addition, Subtraktion, Multiplikation (bis mal 35) und Division (bis durch 30)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l21()   {
    this.level = 21;
    this.numberOperation = 2;
    this.summandMin = 50;
    this.summandMax = 2500;
    this.minuendMin = 50;
    this.minuendMax = 5000;
    this.subtrahendMin = 50;
    this.subtrahendMax = 5000;
    this.zahlenraum = 'bis 5000';
    this.operationen = 'Addition und Subtraktion';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l22()   {
    this.level = 22;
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
    this.zahlenraum = 'bis 5000';
    this.operationen = 'Addition, Subtraktion, Multiplikation (bis mal 40) und Division (bis durch 35)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l23()   {
    this.level = 23;
    this.numberOperation = 2;
    this.summandMin = 200;
    this.summandMax = 5000;
    this.minuendMin = 150;
    this.minuendMax = 10000;
    this.subtrahendMin = 150;
    this.subtrahendMax = 10000;
    this.zahlenraum = 'bis 10000';
    this.operationen = 'Addition und Subtraktion';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public l24()   {
    this.level = 24;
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
    this.zahlenraum = 'bis 10000';
    this.operationen = 'Addition, Subtraktion, Multiplikation (bis mal 50) und Division (bis durch 50)';

    sessionStorage.setItem('level', JSON.stringify(this.level));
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
  }

  public buttonClick() {
    this.router.navigate(['/exerciselevels']);
    
  }
      
}

