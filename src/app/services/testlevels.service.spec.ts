import { TestBed } from '@angular/core/testing';
import { TestlevelsService } from './testlevels.service';

describe('TestlevelsService', () => {
  let service: TestlevelsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TestlevelsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
