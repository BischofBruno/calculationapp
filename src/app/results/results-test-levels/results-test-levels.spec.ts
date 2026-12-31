import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResultsTestLevels } from './results-test-levels';
import { RouterTestingModule } from '@angular/router/testing';

describe('ResultsTestLevels', () => {
  let component: ResultsTestLevels;
  let fixture: ComponentFixture<ResultsTestLevels>;
  let serviceMock: { getData: () => { arg1: string } };  

  beforeEach(async () => {
    serviceMock = {
      getData: () => ({ arg1: 'test-value' }),
    };
    await TestBed.configureTestingModule({
      imports: [ResultsTestLevels],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultsTestLevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
