import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Exercisetestlevels } from './exercisetestlevels';

describe('Exercisetestlevels', () => {
  let component: Exercisetestlevels;
  let fixture: ComponentFixture<Exercisetestlevels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exercisetestlevels],
    }).compileComponents();

    fixture = TestBed.createComponent(Exercisetestlevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
