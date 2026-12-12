import { Component, signal, computed, inject, DestroyRef, afterNextRender } from '@angular/core';
import { Router } from '@angular/router';



@Component({
  imports: [],
  selector: 'app-timer',
  styleUrl: './timer.scss',
  templateUrl: './timer.html',
})
export class Timer {
  private readonly destroyRef = inject(DestroyRef);
  private readonly storageKey = 'timerSeconds';

  // 1. Startet bei jedem Aufruf der Komponente wieder bei 0
  seconds = signal<number>(0);

  // 2. Computed Signal: Formatiert die Sekunden automatisch in MM:SS (z. B. 02:05)
  formattedTime = computed(() => {
    const totalSeconds = this.seconds();
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;

    const paddedMinutes = String(minutes).padStart(2, '0');
    const paddedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${paddedMinutes}:${paddedSeconds}`;
  });

  constructor() {
    let intervalId: ReturnType<typeof setInterval> | undefined;

    // 3. Startet automatisch im Browser, sobald die Komponente aufgerufen wird
    afterNextRender(() => {
      intervalId = setInterval(() => {
        this.seconds.update(current => current + 1);
      }, 1000);
    });

    // 4. Stoppt automatisch und speichert die Sekunden, wenn eine andere Komponente aufgerufen wird
    this.destroyRef.onDestroy(() => {
      if (intervalId) {
        clearInterval(intervalId);
      }
      
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(this.storageKey, this.seconds().toString());
      }
    });
  }

  private loadInitialSeconds(): number {
    if (typeof sessionStorage === 'undefined') {
      return 0;
    }
    const saved = sessionStorage.getItem(this.storageKey);
    const parsed = saved ? parseInt(saved, 10) : 0;
    return Number.isNaN(parsed) ? 0 : parsed;
  }
}