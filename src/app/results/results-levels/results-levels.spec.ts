import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResultsLevels } from './results-levels';

describe('ResultsLevels', () => {
  let component: ResultsLevels;
  let fixture: ComponentFixture<ResultsLevels>;
  let serviceMock: { getData: () => { arg1: string } };  

  beforeEach(async () => {
    serviceMock = {
      getData: () => ({ arg1: 'test-value' }),
    };
    await TestBed.configureTestingModule({
      imports: [ResultsLevels],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultsLevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
