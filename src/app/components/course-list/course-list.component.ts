import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { Course, CoursesService } from '../../services/courses.service';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.css'],
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  loading = true;

  constructor(private coursesService: CoursesService, private router: Router) {}
   ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }
   this.coursesService.getCourses().subscribe({
      next: (res) => {
        this.courses = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching courses', err);
        this.router.navigate(['/login']); 
      },
    });
  }

  goToCourseDetails(courseId: number) {
    this.router.navigate(['/course', courseId]);
  }
}
