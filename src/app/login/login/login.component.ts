import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LayoutComponent } from "../../layout/layout/layout.component";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, LayoutComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

   loginForm:FormGroup;
   
  constructor(private fb:FormBuilder,private router:Router) {
    this.loginForm=this.fb.group({
       username: ['',Validators.required],
       password: ['',[Validators.required,Validators.minLength(6)]]
       });
   }

  ngOnInit(): void {
  }

  login() {

    if(this.loginForm.valid){
      const {username,password}=this.loginForm.value;
      if(username==="admin" && password==="admin123")
      {
        this.router.navigate(['/dashboard']);
      }
      else{
        this.router.navigate(['/login']);
      }
    } else {
      console.log("Form is invalid");
  }
}
}
