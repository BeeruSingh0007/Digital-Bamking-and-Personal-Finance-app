import { Component } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';

@Component({
  selector: 'app-budgeting-goals',
  imports: [IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent],
  templateUrl: './budgeting-goals.component.html',
  styleUrls: ['./budgeting-goals.component.scss']
})
export class BudgetingGoalsComponent {}
