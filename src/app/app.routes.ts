import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { CourseListComponent } from './components/course-list/course-list.component';
import { AuthGuard } from './guards/auth.guard';
import { CourseDetailsComponent } from './components/course-details/course-details.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'courses', component: CourseListComponent,canActivate: [AuthGuard]  },
  { path: 'courses/:id', component: CourseDetailsComponent,canActivate: [AuthGuard]  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' } 
];
