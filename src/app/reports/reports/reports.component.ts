import { Component } from '@angular/core';
import { DashboardHomeComponent } from "../../dashboard/dashboard-home/dashboard-home.component";

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [DashboardHomeComponent],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent {

}
