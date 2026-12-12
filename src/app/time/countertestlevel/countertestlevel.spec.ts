import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Countertestlevel } from './countertestlevel';

describe('Countertestlevel', () => {
  let component: Countertestlevel;
  let fixture: ComponentFixture<Countertestlevel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Countertestlevel],
    }).compileComponents();

    fixture = TestBed.createComponent(Countertestlevel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
