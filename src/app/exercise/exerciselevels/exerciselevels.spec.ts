import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Exerciselevels } from './exerciselevels';

describe('Exerciselevels', () => {
  let component: Exerciselevels;
  let fixture: ComponentFixture<Exerciselevels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exerciselevels],
    }).compileComponents();

    fixture = TestBed.createComponent(Exerciselevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
