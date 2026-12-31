import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfigurationReihen2 } from './configuration-reihen2';

describe('Reihen2', () => {
  let component: ConfigurationReihen2;
  let fixture: ComponentFixture<ConfigurationReihen2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurationReihen2],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigurationReihen2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
