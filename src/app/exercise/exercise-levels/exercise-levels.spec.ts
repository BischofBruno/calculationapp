import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExerciseLevels } from './exercise-levels';

describe('Exerciselevels', () => {
  let component: ExerciseLevels;
  let fixture: ComponentFixture<ExerciseLevels>;
  let serviceMock: { getData: () => { arg1: string } };  

  beforeEach(async () => {
    serviceMock = {
      getData: () => ({ arg1: 'test-value' }),
    };

    await TestBed.configureTestingModule({
      imports: [ExerciseLevels],
    }).compileComponents();

    fixture = TestBed.createComponent(ExerciseLevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
