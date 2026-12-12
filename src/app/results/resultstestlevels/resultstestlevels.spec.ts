import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Resultstestlevels } from './resultstestlevels';

describe('Resultstestlevels', () => {
  let component: Resultstestlevels;
  let fixture: ComponentFixture<Resultstestlevels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Resultstestlevels],
    }).compileComponents();

    fixture = TestBed.createComponent(Resultstestlevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
