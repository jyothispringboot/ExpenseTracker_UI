import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Route_Constants } from '../../../CONSTANTS/Route_Constants';
@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './dashboard-home.component.html',
  styleUrl: './dashboard-home.component.css'
})
export class DashboardHomeComponent {

  Route_Constants = Route_Constants;

  constructor(private router:Router) { }


  pageNavigate(page: string) {
    if(page === Route_Constants.DASHBOARD) {
      this.router.navigate(['/dashboard']);
      return;
    }
    this.router.navigate([`/dashboard/${page}`]);
  }

  // logout function to navigate to login page
  logout() {
    this.router.navigate(['/login']);
  }
}