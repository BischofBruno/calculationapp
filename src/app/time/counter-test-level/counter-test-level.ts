import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-counter-test-level',
  styleUrl: './counter-test-level.scss',
  templateUrl: './counter-test-level.html',
})
export class CounterTestLevel implements OnInit {
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  // Startwert: 360 Sekunden (6 Minuten)
  secondsLeft = signal(360);
  
  // Formatiert die Sekunden automatisch in MM:SS (z.B. "06:00")
  formattedTime = computed(() => {
    const totalSeconds = this.secondsLeft();
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  });

  ngOnInit(): void {
    const intervalId = setInterval(() => {
      const current = this.secondsLeft();

      if (current > 1) {
        this.secondsLeft.update((val) => val - 1);
      } else {
        this.secondsLeft.set(0);
        clearInterval(intervalId);
        // Wechsel zur Ziel-Komponente (Route anpassen!)
        this.router.navigate(['/resultstestlevels']);
      }
    }, 1000);

    // Stoppt den Timer sauber, falls der Nutzer die Seite vorher verlässt
    this.destroyRef.onDestroy(() => clearInterval(intervalId));
  }
}