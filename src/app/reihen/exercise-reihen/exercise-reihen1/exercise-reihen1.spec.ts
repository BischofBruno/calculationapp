import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExerciseReihen1 } from './exercise-reihen1';
import { RouterTestingModule } from '@angular/router/testing';

describe('ExerciseReihen1', () => {
  let component: ExerciseReihen1;
  let fixture: ComponentFixture<ExerciseReihen1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ExerciseReihen1,
        RouterTestingModule // <-- Router-Modul hinzufügen
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ExerciseReihen1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
