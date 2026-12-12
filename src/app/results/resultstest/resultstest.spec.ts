import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Resultstest } from './resultstest';

describe('Resultstest', () => {
  let component: Resultstest;
  let fixture: ComponentFixture<Resultstest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Resultstest],
    }).compileComponents();

    fixture = TestBed.createComponent(Resultstest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
