import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuReihen } from './menu-reihen';
import { RouterTestingModule } from '@angular/router/testing';

describe('MenuReihen', () => {
  let component: MenuReihen;
  let fixture: ComponentFixture<MenuReihen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuReihen, RouterTestingModule], // RouterTestingModule hinzufügen
    }).compileComponents();

    fixture = TestBed.createComponent(MenuReihen);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
