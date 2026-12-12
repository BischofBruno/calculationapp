import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Configurationtestlevels } from './configurationtestlevels';

describe('Configurationtestlevels', () => {
  let component: Configurationtestlevels;
  let fixture: ComponentFixture<Configurationtestlevels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Configurationtestlevels],
    }).compileComponents();

    fixture = TestBed.createComponent(Configurationtestlevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
