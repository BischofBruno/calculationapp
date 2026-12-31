import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExerciseReihen2 } from './exercise-reihen2';
import { provideRouter } from '@angular/router';


describe('Reihen2', () => {
  let component: ExerciseReihen2;
  let fixture: ComponentFixture<ExerciseReihen2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExerciseReihen2], // Standalone-Komponente
      providers: [
        provideRouter([]) // <-- Leere Routen, nur für den Provider
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ExerciseReihen2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
