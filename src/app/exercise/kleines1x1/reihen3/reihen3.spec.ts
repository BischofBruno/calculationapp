import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Reihen3 } from './reihen3';

describe('Reihen3', () => {
  let component: Reihen3;
  let fixture: ComponentFixture<Reihen3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reihen3],
    }).compileComponents();

    fixture = TestBed.createComponent(Reihen3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
