import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ExerciseTestLevels } from './exercise-test-levels';


describe('ExerciseTestLevels', () => {
  let component: ExerciseTestLevels;
  let fixture: ComponentFixture<ExerciseTestLevels>;
  let serviceMock: { getData: () => { arg1: string } };

  beforeEach(async () => {
    serviceMock = {
      getData: () => ({ arg1: 'test-value' }),
    };
    await TestBed.configureTestingModule({
      imports: [ExerciseTestLevels],
      }).compileComponents();

    fixture = TestBed.createComponent(ExerciseTestLevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ExerciseTestLevels);
    const component = fixture.componentInstance;
  
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });
});
