import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Configurationtest } from './configurationtest';

describe('Configurationtest', () => {
  let component: Configurationtest;
  let fixture: ComponentFixture<Configurationtest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Configurationtest],
    }).compileComponents();

    fixture = TestBed.createComponent(Configurationtest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
