import { Component, OnInit, inject, PLATFORM_ID, computed,  } from '@angular/core';
import { CoreService } from '../../services/core.service';
import { FormType } from '../../configuration/form-type';
import { Router } from '@angular/router';
import { DatePipe, isPlatformBrowser } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-resultslevels',
  styleUrl: './resultslevels.scss',
  templateUrl: './resultslevels.html',
})
export class Resultslevels {
  private actualTaskNumber!: number;
  private actualCorrect!: number;
  private actualFalse!: number;
  private level!: number;
  private operationen!: string;
  private zahlenraum!: string;
 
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

  
  constructor() {
    this.actualTaskNumber = JSON.parse(sessionStorage.getItem('actualTaskNumber') ?? '0'); 
    this.actualCorrect = JSON.parse(sessionStorage.getItem('actualCorrect') ?? '0'); 
    this.actualFalse = JSON.parse(sessionStorage.getItem('actualFalse') ?? '0'); 
    this.level = parseInt(sessionStorage.getItem('level') ?? '0', 10);
    this.operationen = sessionStorage.getItem('operationen') ?? '';
    // entfernt Anführungs- und Schlusszeichen von Strings
    this.operationen = this.operationen.replace(/^"|"$/g, '');
    this.zahlenraum = sessionStorage.getItem('zahlenraum') ?? '';
    this.zahlenraum = this.zahlenraum.replace(/^"|"$/g, '');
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
