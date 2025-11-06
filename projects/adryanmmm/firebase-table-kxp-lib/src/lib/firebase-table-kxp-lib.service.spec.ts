import { TestBed } from '@angular/core/testing';

import { FirebaseTableKxpLibService } from './firebase-table-kxp-lib.service';

describe('FirebaseTableKxpLibService', () => {
  let service: FirebaseTableKxpLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FirebaseTableKxpLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
