import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConfigurationTestLevels } from './configuration-test-levels';

describe('Configurationtestlevels', () => {
  let component: ConfigurationTestLevels;
  let fixture: ComponentFixture<ConfigurationTestLevels>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurationTestLevels],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigurationTestLevels);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
