import { Component } from '@angular/core';
import { DashboardHomeComponent } from "../../dashboard/dashboard-home/dashboard-home.component";

@Component({
  selector: 'app-budget',
  standalone: true,
  imports: [DashboardHomeComponent],
  templateUrl: './budget.component.html',
  styleUrl: './budget.component.css'
})
export class BudgetComponent {

}
