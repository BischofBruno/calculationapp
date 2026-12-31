import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { provideRouter } from '@angular/router';
import { provideLocationMocks } from '@angular/common/testing';
import { MatButtonModule } from '@angular/material/button';
import { RouterOutlet, RouterLink, RouterModule } from '@angular/router';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, MatButtonModule, RouterOutlet, RouterLink, RouterModule],
      providers: [
        provideRouter([]),  // Leere Routen-Konfiguration
        provideLocationMocks()  // Mock für Location, damit der Router funktioniert
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the correct title signal', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance as App & { title: () => string };
    expect(app.title()).toBe('calculationapp');
  });

  it('should toggle the menu', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app.isMenuOpen).toBe(false);
    app.toggleMenu();
    expect(app.isMenuOpen).toBe(true);
    app.toggleMenu();
    expect(app.isMenuOpen).toBe(false);
  });
});
