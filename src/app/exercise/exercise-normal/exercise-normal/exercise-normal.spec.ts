import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExerciseNormal } from './exercise-normal';

describe('ExerciseNormal', () => {
  let component: ExerciseNormal;
  let fixture: ComponentFixture<ExerciseNormal>;
  let serviceMock: { getData: () => { arg1: string } };

  beforeEach(async () => {
    serviceMock = {
      getData: () => ({ arg1: 'test-value' }),
    };
    await TestBed.configureTestingModule({
      imports: [ExerciseNormal],
    }).compileComponents();

    fixture = TestBed.createComponent(ExerciseNormal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
