import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExerciseReihen4 } from './exercise-reihen4';

describe('ExerciseReihen4', () => {
  let component: ExerciseReihen4;
  let fixture: ComponentFixture<ExerciseReihen4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExerciseReihen4],
    }).compileComponents();

    fixture = TestBed.createComponent(ExerciseReihen4);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
