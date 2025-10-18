import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Course, CoursesService } from '../../services/courses.service';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './course-details.component.html',
})
export class CourseDetailsComponent implements OnInit {
  course!: Course;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private coursesService: CoursesService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/courses']);
      return;
    }
    this.coursesService.getCourseById(id).subscribe({
      next: (res) => {
        this.course = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Could not load course details';
        this.loading = false;
      },
    });
  }

  backToCourses() {
    this.router.navigate(['/courses']);
  }
}
