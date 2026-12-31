import { Component, OnInit, inject, PLATFORM_ID, computed,  } from '@angular/core';
import { CoreService } from '../../services/core.service';
import { FormType } from '../../configuration/form-type';
import { Router } from '@angular/router';
import { DatePipe, isPlatformBrowser } from '@angular/common';

@Component({
  imports: [ DatePipe ],
  selector: 'app-results-normal',
  styleUrl: './results-normal.scss',
  templateUrl: './results-normal.html',
})
export class ResultsNormal implements OnInit  {
  private actualTaskNumber!: number;
  private actualCorrect!: number;
  private actualFalse!: number;
  private numberOperation!: number;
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
  private name!: String;
  
  private values!: FormType[];

  jetzt = new Date();

  private secondsTimer!: number;

  private platformId = inject(PLATFORM_ID);

  // 2. Computed Signal: Formatiert die Sekunden automatisch in MM:SS (z. B. 02:05)
  formattedTime = computed(() => {
    this.secondsTimer = JSON.parse(sessionStorage.getItem('timerSeconds') ?? '0');
    const totalSeconds = this.secondsTimer;
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;

    const paddedMinutes = String(minutes).padStart(2, '0');
    const paddedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${paddedMinutes}:${paddedSeconds}`;
  });

  private printOrSavePdf(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.print();
    }
  }

  constructor(
    private coreService: CoreService,
    private router: Router,
  ) { 
    
    this.actualTaskNumber = JSON.parse(sessionStorage.getItem('actualTaskNumber') ?? '0'); 
    this.actualCorrect = JSON.parse(sessionStorage.getItem('actualCorrect') ?? '0'); 
    this.actualFalse = JSON.parse(sessionStorage.getItem('actualFalse') ?? '0');
       
  }

  ngOnInit(): void {
    this.values = this.coreService.getConfig();
    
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
  }

  private formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(secs)}`;
  }

  private pad(value: number): string {
    return value < 10 ? `0${value}` : value.toString();
  }

}
