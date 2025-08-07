import { TestBed } from '@angular/core/testing';

import { RescuedService } from './rescued-api';

describe('RescuedService', () => {
  let service: RescuedService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RescuedService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
