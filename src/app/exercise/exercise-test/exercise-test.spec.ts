import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExerciseTest } from './exercise-test';

describe('ExerciseTest', () => {
  let component: ExerciseTest;
  let fixture: ComponentFixture<ExerciseTest>;
  let serviceMock: { getData: () => { arg1: string } };

  beforeEach(async () => {
    serviceMock = {
      getData: () => ({ arg1: 'test-value' }),
    };
    await TestBed.configureTestingModule({
      imports: [ExerciseTest],
    }).compileComponents();

    fixture = TestBed.createComponent(ExerciseTest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
