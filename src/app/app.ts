import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterOutlet, RouterLink } from '@angular/router';
import { isActive, Router, RouterModule } from '@angular/router';



@Component({
  imports: [RouterOutlet, MatButtonModule, RouterLink, RouterModule ], 
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})

export class App {
  private readonly router = inject(Router);
  protected readonly startseiteAktiv = isActive('/', this.router, { paths: 'exact' });
  protected readonly title = signal('calculationapp');

  isMenuOpen: boolean = false;
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
