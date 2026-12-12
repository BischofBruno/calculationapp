import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Reihen1 } from './reihen1';

describe('Reihen1', () => {
  let component: Reihen1;
  let fixture: ComponentFixture<Reihen1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reihen1],
    }).compileComponents();

    fixture = TestBed.createComponent(Reihen1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
