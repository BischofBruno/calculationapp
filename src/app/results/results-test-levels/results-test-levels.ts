import { Component, OnInit, inject, PLATFORM_ID, computed, signal } from '@angular/core';
import { FormType } from '../../configuration/form-type';
import { Router } from '@angular/router';
import { DatePipe, isPlatformBrowser } from '@angular/common';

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
  imports: [DatePipe],
  selector: 'app-results-test-levels',
  styleUrl: './results-test-levels.scss',
  templateUrl: './results-test-levels.html',
})
export class ResultsTestLevels {
  private actualTaskNumber!: number;
  private actualCorrect!: number;
  private actualFalse!: number;
  private level!: string;
  private operationen!: string;
  private zahlenraum!: string;
  private name!: string;
  private note!: number;
  private counter!: number;
  private punkte!: number;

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
  private punkteNoteSechs!: number;
  private punkteNoteVier!: number;
  private numberOperation!: number;
 
  private values!: FormType[];

  private selectedLevel: LevelTestConfig | any;

  jetzt = new Date();

  private secondsTimer!: number;

  private platformId = inject(PLATFORM_ID);

  // 2. Computed Signal: Formatiert die Sekunden automatisch in MM:SS (z. B. 02:05)
  // dieser Counter hat immer 360 Sekunden
  formattedTime = computed(() => {
    this.secondsTimer = 360;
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
    private router: Router,
  ) { }
  
  // Signal mit der Standardmeldung initialisieren
  statusMeldung = signal<string>('Kein Eintrag im SessionStorage gefunden.');

  ngOnInit(): void {

    this.loadLevelFromStorage();
    // Prüfen, ob der Code im Browser läuft (wichtig bei Angular SSR/Hydration)
    if (isPlatformBrowser(this.platformId)) {
      const note = sessionStorage.getItem('note');
      
      // Falls null oder undefined, bleibt die Standardmeldung erhalten
      this.statusMeldung.set(note ?? 'Kein Eintrag im SessionStorage gefunden.');
    }
  
    this.actualTaskNumber = JSON.parse(sessionStorage.getItem('actualTaskNumber') ?? '0'); 
    this.actualCorrect = JSON.parse(sessionStorage.getItem('actualCorrect') ?? '0'); 
    this.actualFalse = JSON.parse(sessionStorage.getItem('actualFalse') ?? '0');
    this.punkte = JSON.parse(sessionStorage.getItem('erreichte Punkte') ?? '0'); 
    this.note = JSON.parse(sessionStorage.getItem('aktuelle Note') ?? '0'); 
    
    // Vor dem Zugriff prüfen
  if (this.name && this.name.length > 0) {
      const firstElement = this.name[0];
      this.name = String(this.values[0].value); 
      }
  }

  // notwendige Werte werden ausgelesen
  public loadLevelFromStorage(): void {
    const savedData = sessionStorage.getItem('LevelTestConfig');
  if (savedData) {
    this.selectedLevel = JSON.parse(savedData) as LevelTestConfig;

    const level = this.selectedLevel as unknown as Record<string, unknown>;
    const string = (name: string): string => String(level[name] ?? '');
    const number = (name: string): number => Number(level[name] ?? 0);

    // Einzelne Werte abrufen – nur die Namen angeben, nicht den Storage-Zugriff
    this.level = String(level['level'] ?? '');
    this.numberOperation = number('operation')
    this.punkteNoteVier = number('PunkteNoteVier');
    this.punkteNoteSechs = number('PunkteNoteSechs');
    this.operationen = String(level['Operationen'] ?? '');
    this.zahlenraum = String(level['Zahlenraum'] ?? '');
    }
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

