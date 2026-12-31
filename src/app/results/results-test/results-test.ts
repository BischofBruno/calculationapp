import { Component, OnInit, inject, PLATFORM_ID, computed, signal } from '@angular/core';
import { TestService } from '../../services/test.service';
import { FormType } from '../../configuration/form-type';
import { Router } from '@angular/router';
import { DatePipe, isPlatformBrowser } from '@angular/common';

@Component({
  imports: [ DatePipe ],
  selector: 'app-results-test',
  styleUrl: './results-test.scss',
  templateUrl: './results-test.html',
})
export class ResultsTest implements OnInit {
  private plusPunkte!: number;
  private minusPunkte!: number;
  private actualPunkte!: number;
  private numberOperation!: number;
  private name!: string;
  private counter!: number;
  private punkteNoteSechs!: number;
  private punkteNoteVier!: number;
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
  private actualTaskNumber!: number;
  private actualCorrect!: Number;
  private actualFalse!: Number;
  private punkte!: number;
  private note!: number;
  
  private values!: FormType[];

  jetzt = new Date();

  private secondsTimer!: number;

  private platformId = inject(PLATFORM_ID);

  // 2. Computed Signal: Formatiert die Sekunden automatisch in MM:SS (z. B. 02:05)
  formattedTime = computed(() => {
    this.secondsTimer = this.counter = Number(this.values[0].value)*60;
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
    private TestService: TestService,
    private router: Router,
  ) { }
  
  // Signal mit der Standardmeldung initialisieren
  statusMeldung = signal<string>('Kein Eintrag im SessionStorage gefunden.');

  ngOnInit(): void {
    // Prüfen, ob der Code im Browser läuft (wichtig bei Angular SSR/Hydration)
    if (isPlatformBrowser(this.platformId)) {
      const note = sessionStorage.getItem('note');
      
      // Falls null oder undefined, bleibt die Standardmeldung erhalten
      this.statusMeldung.set(note ?? 'Kein Eintrag im SessionStorage gefunden.');
    }
   
    this.actualTaskNumber = JSON.parse(sessionStorage.getItem('actualTaskNumber') ?? '0'); 
    this.actualCorrect = JSON.parse(sessionStorage.getItem('actualCorrect') ?? '0'); 
    this.actualFalse = JSON.parse(sessionStorage.getItem('actualFalse') ?? '0');
    this.punkte = JSON.parse(sessionStorage.getItem('punkte') ?? '0');

    // Wert im Test prüfen, bevor er geparst wird
    const storedValue = localStorage.getItem('note');
      if (storedValue) {
      const data = JSON.parse(storedValue);
      this.note = JSON.parse(sessionStorage.getItem('note') ?? '0'); // Note wird weiter oben bestimmt, je nachdem, ob ein Wert vorliegt!
      }
      
  
    this.values = this.TestService.getConfig();
    
      this.name = String(this.values[1].value);
      this.plusPunkte = Number(this.values[2].value);
      this.minusPunkte = Number(this.values[3].value);
      this.punkteNoteSechs = Number(this.values[4].value);
      this.punkteNoteVier = Number(this.values[5].value);
      this.summandMin = Number(this.values[6].value);
      this.summandMax = Number(this.values[7].value);
      this.minuendMin = Number(this.values[8].value);
      this.minuendMax = Number(this.values[9].value);
      this.subtrahendMin = Number(this.values[10].value);
      this.subtrahendMax = Number(this.values[11].value);
      this.faktorMin = Number(this.values[12].value);
      this.faktorMax = Number(this.values[13].value);
      this.divisorMin = Number(this.values[14].value);
      this.divisorMax = Number(this.values[15].value);
      this.numberOperation = Number(this.values[16].value);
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

