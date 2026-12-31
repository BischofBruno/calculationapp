import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Counter } from './counter';

describe('Counter', () => {
  let component: Counter;
  let fixture: ComponentFixture<Counter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Counter],
    }).compileComponents();

    // 1. Zuerst: fixture erstellen
    fixture = TestBed.createComponent(Counter);
    component = fixture.componentInstance;

    // 2. Dann: Input setzen
    fixture.componentRef.setInput('startSeconds', 10);

    // 3. Zuletzt: Change Detection auslösen
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
