import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Reihen2 } from './reihen2';

describe('Reihen2', () => {
  let component: Reihen2;
  let fixture: ComponentFixture<Reihen2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reihen2],
    }).compileComponents();

    fixture = TestBed.createComponent(Reihen2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
