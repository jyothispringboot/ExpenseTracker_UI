import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoryServiceService {
 
  private baseUrl = 'http://localhost:8765/api/categories';

  constructor(private http: HttpClient) { }

   getCategories(): Observable<any[]>{    
   return this.http.get<any[]>(`${this.baseUrl}/all`);
  }

  addCategory( payload: any):Observable<any[]>{
    return this.http.post<any[]>(`${this.baseUrl}/add`,payload)

  }
}
