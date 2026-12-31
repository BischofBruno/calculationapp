import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExerciseReihen3 } from './exercise-reihen3';

describe('ExerciseReihen3', () => {
  let component: ExerciseReihen3;
  let fixture: ComponentFixture<ExerciseReihen3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExerciseReihen3],
    }).compileComponents();

    fixture = TestBed.createComponent(ExerciseReihen3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
