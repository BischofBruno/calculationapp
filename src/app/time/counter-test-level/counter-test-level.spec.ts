import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CounterTestLevel } from './counter-test-level';

describe('Countertestlevel', () => {
  let component: CounterTestLevel;
  let fixture: ComponentFixture<CounterTestLevel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterTestLevel],
    }).compileComponents();

    fixture = TestBed.createComponent(CounterTestLevel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
