import { TestBed } from '@angular/core/testing';

import { Restapi } from './restapi';

describe('Restapi', () => {
  let service: Restapi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Restapi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
