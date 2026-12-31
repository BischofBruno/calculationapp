import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfigurationLevels } from './configuration-levels';

describe('configurationLevels', () => {
  let component: ConfigurationLevels;
  let fixture: ComponentFixture<ConfigurationLevels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurationLevels],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigurationLevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
