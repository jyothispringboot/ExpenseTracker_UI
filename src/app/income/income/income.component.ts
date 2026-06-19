import { Component } from '@angular/core';
import { DashboardHomeComponent } from "../../dashboard/dashboard-home/dashboard-home.component";

@Component({
  selector: 'app-income',
  standalone: true,
  imports: [DashboardHomeComponent],
  templateUrl: './income.component.html',
  styleUrl: './income.component.css'
})
export class IncomeComponent {

}
