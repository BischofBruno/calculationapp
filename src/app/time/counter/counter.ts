import { Component, OnInit, OnDestroy, inject, input, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-counter',
  styleUrl: './counter.scss',
  templateUrl: './counter.html',
})
export class Counter implements OnInit, OnDestroy {
  // Injects (moderner Angular-Standard)
  private router = inject(Router);

  // Inputs über Signal-Inputs
  startSeconds = input.required<number>();
  
  // Interner State als Signal
  remainingSeconds = signal<number>(0);

  // 2. Computed Signal: Formatiert die Sekunden automatisch in MM:SS (z. B. 02:05)
  formattedTime = computed(() => {
    const totalSeconds = this.remainingSeconds();
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;

    const paddedMinutes = String(minutes).padStart(2, '0');
    const paddedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${paddedMinutes}:${paddedSeconds}`;
  });
  
  private intervalId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    // Initialwert setzen
    this.remainingSeconds.set(this.startSeconds());

    // Falls 0 oder negativ übergeben wurde, sofort weiterleiten
    if (this.remainingSeconds() <= 0) {
      this.navigateNext();
      return;
    }

    // Timer starten
    this.startCounter();
  }

  private startCounter(): void {
    this.intervalId = setInterval(() => {
      this.remainingSeconds.update(sec => sec - 1);

      if (this.remainingSeconds() <= 0) {
        this.stopCounter();
        this.navigateNext();
      }
    }, 1000);
  }

  private stopCounter(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private navigateNext(): void {
    this.router.navigate(['/resultstest']);
  }

  // Wichtig: Timer bereinigen, falls der Nutzer die Seite vorher manuell verlässt
  ngOnDestroy(): void {
    this.stopCounter();
  }
}
