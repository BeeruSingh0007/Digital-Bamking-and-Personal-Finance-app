import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { IGX_CARD_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { BudgetingGoalsComponent } from './budgeting-goals.component';

describe('BudgetingGoalsComponent', () => {
  let component: BudgetingGoalsComponent;
  let fixture: ComponentFixture<BudgetingGoalsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BudgetingGoalsComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_CARD_DIRECTIVES, IGX_LINEAR_PROGRESS_BAR_DIRECTIVES, IgxButtonDirective, IgxIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BudgetingGoalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
