import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfigurationTest } from './configuration-test';

describe('Configurationtest', () => {
  let component: ConfigurationTest;
  let fixture: ComponentFixture<ConfigurationTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurationTest],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigurationTest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
