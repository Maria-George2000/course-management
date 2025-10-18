import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Course {
  id: number;
  title: string;
  description: string;
  instructor?: string;
}

@Injectable({
  providedIn: 'root',
})
export class CoursesService {
  private apiUrl = 'https://corpbackdev.smartlearnlms.com/course/';

  constructor(private http: HttpClient) {}
  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl);  //The interceptor will add tokens
  }
  getCourseById(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}${id}/`); 
  }
}
