import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfigurationReihen1 } from './configuration-reihen1';

describe('Configuration', () => {
  let component: ConfigurationReihen1;
  let fixture: ComponentFixture<ConfigurationReihen1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurationReihen1],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigurationReihen1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
