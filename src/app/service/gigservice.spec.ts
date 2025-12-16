import { TestBed } from '@angular/core/testing';

import { Gigservice } from './gigservice';

describe('Gigservice', () => {
  let service: Gigservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Gigservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
