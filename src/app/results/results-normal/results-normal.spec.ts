import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ResultsNormal } from './results-normal';

describe('Normal', () => {
  let component: ResultsNormal;
  let fixture: ComponentFixture<ResultsNormal>;
  let serviceMock: { getData: () => { arg1: string } };  

  beforeEach(async () => {
    serviceMock = {
      getData: () => ({ arg1: 'test-value' }),
    };
    await TestBed.configureTestingModule({
      imports: [ResultsNormal],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultsNormal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
