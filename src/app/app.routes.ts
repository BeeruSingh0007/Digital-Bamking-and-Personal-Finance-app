import { Routes } from '@angular/router';

import { PageNotFoundComponent } from './error-routing/not-found/not-found.component';
import { UncaughtErrorComponent } from './error-routing/error/uncaught-error.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AccountsTransactionsComponent } from './accounts-transactions/accounts-transactions.component';
import { BudgetingGoalsComponent } from './budgeting-goals/budgeting-goals.component';

export const routes: Routes = [
  { path: '', redirectTo: 'accounts-transactions', pathMatch: 'full' },
  { path: 'error', component: UncaughtErrorComponent },
  { path: 'dashboard', component: DashboardComponent, data: { text: 'Dashboard' } },
  { path: 'accounts-transactions', component: AccountsTransactionsComponent, data: { text: 'Accounts-Transactions' } },
  { path: 'budgeting-goals', component: BudgetingGoalsComponent, data: { text: 'Budgeting-Goals' } },
  { path: '**', component: PageNotFoundComponent } // must always be last
];
