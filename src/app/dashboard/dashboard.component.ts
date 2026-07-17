import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxIconComponent } from 'igniteui-angular';
import { IgxCategoryChartModule } from 'igniteui-angular-charts';
import { Subject, takeUntil } from 'rxjs';
import { CategoriesType } from '../models/spending-data/categories-type';
import { SpendingDataService } from '../services/spending-data.service';

@Component({
  selector: 'app-dashboard',
  imports: [IGX_CARD_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxCategoryChartModule, IgxAvatarComponent, IgxIconComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public recentTransactionsListSelectedItem?: string;
  public spendingDataCategories: CategoriesType[] = [];

  constructor(
    public spendingDataService: SpendingDataService,
  ) {}


  ngOnInit() {
    this.spendingDataService.getCategories().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.spendingDataCategories = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
