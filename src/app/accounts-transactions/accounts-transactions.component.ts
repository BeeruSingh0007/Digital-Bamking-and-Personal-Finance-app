import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_GRID_DIRECTIVES } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { LedgerType } from '../models/banking-db-ledger/ledger-type';
import { BankingDbLedgerService } from '../services/banking-db-ledger.service';

@Component({
  selector: 'app-accounts-transactions',
  imports: [IGX_GRID_DIRECTIVES],
  templateUrl: './accounts-transactions.component.html',
  styleUrls: ['./accounts-transactions.component.scss']
})
export class AccountsTransactionsComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public bankingDbLedgerLedger: LedgerType[] = [];

  constructor(
    public bankingDbLedgerService: BankingDbLedgerService,
  ) {}


  ngOnInit() {
    this.bankingDbLedgerService.getLedger().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.bankingDbLedgerLedger = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
