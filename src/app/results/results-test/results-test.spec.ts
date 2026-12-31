import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResultsTest } from './results-test';

describe('ResultsTest', () => {
  let component: ResultsTest;
  let fixture: ComponentFixture<ResultsTest>;
  let serviceMock: { getData: () => { arg1: string } };  

  beforeEach(async () => {
    serviceMock = {
      getData: () => ({ arg1: 'test-value' }),
    };
    await TestBed.configureTestingModule({
      imports: [ResultsTest],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultsTest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
