import { Component, signal } from '@angular/core';
import { DashboardHomeComponent } from "../../dashboard/dashboard-home/dashboard-home.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CategoryServiceService } from '../../services/category-service.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,FormsModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent {

  categoryName=signal('')
  categoryDescription=signal('')
  categoriesList: any[] = [];
  

  ngOnInit(): void {
    this.loadCategories();
  }

  constructor(private catService:CategoryServiceService) { }

  loadCategories() {
    // Call the service method to load categories
    this.catService.getCategories().subscribe({      
      next: (data:any) =>{
         this.categoriesList = data;
        console.log('Retrieved Category details from the table !', this.categoriesList);    
      },
      error: (err) => console.error('Connection failed to microservice:', err)
    });   
  } 

  // ********** Adding the new category to the database ****************************

  addCategory(){
    alert(this.categoryName());
    const payload={
      categoryName:this.categoryName(),
      categoryDescription:this.categoryDescription()
    };
   
      if (!payload.categoryName || !payload.categoryDescription) {
      alert('Please fill out both fields.');
      return;
    }
    this.catService.addCategory(payload).subscribe({
    next: (response:any) => {
      console.log('Database saved successfully:', response);
      
      // Clear the input fields on the UI screen instantly
      this.categoryName.set('');
      this.categoryDescription.set('');
      
      this.loadCategories(); // Refresh your table loop layout
    },
    error: (err) => console.error('Failed to update microservice records:', err)
  });
  }

}
