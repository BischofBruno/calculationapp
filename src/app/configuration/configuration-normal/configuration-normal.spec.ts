import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfigurationNormal } from '../configuration-normal/configuration-normal';
import { provideRouter } from '@angular/router';

describe('Configuration', () => {
  let component: ConfigurationNormal;
  let fixture: ComponentFixture<ConfigurationNormal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurationNormal],
      providers: [provideRouter([])]  // Router bereitstellen
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigurationNormal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
