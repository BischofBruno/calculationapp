import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Exercisetest } from './exercisetest';

describe('Exercisetest', () => {
  let component: Exercisetest;
  let fixture: ComponentFixture<Exercisetest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exercisetest],
    }).compileComponents();

    fixture = TestBed.createComponent(Exercisetest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
