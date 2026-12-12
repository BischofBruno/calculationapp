import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Resultslevels } from './resultslevels';

describe('Resultslevels', () => {
  let component: Resultslevels;
  let fixture: ComponentFixture<Resultslevels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Resultslevels],
    }).compileComponents();

    fixture = TestBed.createComponent(Resultslevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
