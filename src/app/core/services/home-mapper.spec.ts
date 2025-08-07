import { TestBed } from '@angular/core/testing';

import { HomeMapper } from './home-mapper';

describe('Home', () => {
  let service: HomeMapper;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HomeMapper);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
