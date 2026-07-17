import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { BankingDbLedgerService } from './banking-db-ledger.service';

describe('BankingDbLedgerService', () => {
  let service: BankingDbLedgerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(BankingDbLedgerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
