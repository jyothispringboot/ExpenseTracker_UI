import { Routes } from '@angular/router';
import { DashboardHomeComponent } from './dashboard/dashboard-home/dashboard-home.component';
import { IncomeComponent } from './income/income/income.component';
import { CategoriesComponent } from './categories/categories/categories.component';
import { ReportsComponent } from './reports/reports/reports.component';
import { ExpensesComponent } from './expenses/expenses/expenses.component';
import { BudgetComponent } from './budget/budget/budget.component';
import { Route_Constants } from '../CONSTANTS/Route_Constants';
import { LoginComponent } from './login/login/login.component';



export const routes: Routes = [
    {
        path: Route_Constants.DASHBOARD,
        component:DashboardHomeComponent,
        children:[
            {path: Route_Constants.REPORT,component:ReportsComponent},
            {path: Route_Constants.CATEGORY,component:CategoriesComponent},
            {path: Route_Constants.EXPENSE,component:ExpensesComponent},
            {path: Route_Constants.INCOME,component:IncomeComponent},           
            {path: Route_Constants.BUDGET,component:BudgetComponent},
        ]
    },    
    { path: Route_Constants.LOGIN, component: LoginComponent },
    {path: '',component:LoginComponent}
    
];
