import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LedgerType } from '../models/banking-db-ledger/ledger-type';
import { BankingDbLedger } from '../static-data/banking-db-ledger';

@Injectable({
  providedIn: 'root'
})
export class BankingDbLedgerService {
  public getLedger(): Observable<LedgerType[]> {
    return of(BankingDbLedger['LedgerType']);
  }
}
