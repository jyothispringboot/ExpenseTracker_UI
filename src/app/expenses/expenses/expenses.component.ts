import { Component } from '@angular/core';
import { DashboardHomeComponent } from "../../dashboard/dashboard-home/dashboard-home.component";

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [DashboardHomeComponent],
  templateUrl: './expenses.component.html',
  styleUrl: './expenses.component.css'
})
export class ExpensesComponent {

}
