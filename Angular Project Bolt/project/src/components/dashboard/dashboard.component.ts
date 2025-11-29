import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <div class="dashboard-header">
        <div class="header-content">
          <h1>Welcome, {{ currentUser?.name }}</h1>
          <p class="role-badge" [class]="'role-' + currentUser?.role">{{ currentUser?.role | titlecase }}</p>
        </div>
        <button (click)="logout()" class="logout-btn">Logout</button>
      </div>

      <div class="dashboard-grid">
        <!-- Admin Dashboard -->
        <div *ngIf="currentUser?.role === 'admin'" class="admin-dashboard">
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-icon">👨‍🎓</div>
              <div class="stat-content">
                <h3>{{ totalStudents }}</h3>
                <p>Total Students</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">📚</div>
              <div class="stat-content">
                <h3>{{ totalCourses }}</h3>
                <p>Total Courses</p>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">👨‍🏫</div>
              <div class="stat-content">
                <h3>{{ totalTeachers }}</h3>
                <p>Total Teachers</p>
              </div>
            </div>
          </div>

          <div class="action-grid">
            <div class="action-card" (click)="navigate('/students')">
              <div class="action-icon">👨‍🎓</div>
              <h3>Manage Students</h3>
              <p>Add, edit, and view student records</p>
            </div>
            <div class="action-card" (click)="navigate('/courses')">
              <div class="action-icon">📚</div>
              <h3>Manage Courses</h3>
              <p>Create and manage course offerings</p>
            </div>
            <div class="action-card" (click)="navigate('/teachers')">
              <div class="action-icon">👨‍🏫</div>
              <h3>Manage Teachers</h3>
              <p>Add and assign teaching staff</p>
            </div>
            <div class="action-card" (click)="navigate('/search')">
              <div class="action-icon">🔍</div>
              <h3>Search</h3>
              <p>Find students, courses, and teachers</p>
            </div>
          </div>
        </div>

        <!-- Student Dashboard -->
        <div *ngIf="currentUser?.role === 'student'" class="student-dashboard">
          <div class="welcome-card">
            <h2>Student Portal</h2>
            <p>Manage your academic journey</p>
          </div>
          
          <div class="action-grid">
            <div class="action-card" (click)="navigate('/my-courses')">
              <div class="action-icon">📖</div>
              <h3>My Courses</h3>
              <p>View your enrolled courses</p>
            </div>
            <div class="action-card" (click)="navigate('/course-registration')">
              <div class="action-icon">✏️</div>
              <h3>Course Registration</h3>
              <p>Register for new courses</p>
            </div>
            <div class="action-card" (click)="navigate('/my-teachers')">
              <div class="action-icon">👨‍🏫</div>
              <h3>My Teachers</h3>
              <p>View your course instructors</p>
            </div>
          </div>
        </div>

        <!-- Teacher Dashboard -->
        <div *ngIf="currentUser?.role === 'teacher'" class="teacher-dashboard">
          <div class="welcome-card">
            <h2>Teacher Portal</h2>
            <p>Manage your teaching assignments</p>
          </div>
          
          <div class="action-grid">
            <div class="action-card" (click)="navigate('/my-teaching')">
              <div class="action-icon">📚</div>
              <h3>My Courses</h3>
              <p>View your assigned courses</p>
            </div>
            <div class="action-card" (click)="navigate('/my-students')">
              <div class="action-icon">👨‍🎓</div>
              <h3>My Students</h3>
              <p>View students in your courses</p>
            </div>
            <div class="action-card" (click)="navigate('/course-management')">
              <div class="action-icon">⚙️</div>
              <h3>Course Management</h3>
              <p>Manage course content and enrollment</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
      padding: 24px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .header-content h1 {
      margin: 0 0 8px 0;
      color: #2d3748;
      font-size: 28px;
      font-weight: 700;
    }

    .role-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 16px;
      font-size: 14px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .role-admin {
      background: #fed7d7;
      color: #c53030;
    }

    .role-student {
      background: #c6f6d5;
      color: #38a169;
    }

    .role-teacher {
      background: #bee3f8;
      color: #3182ce;
    }

    .logout-btn {
      padding: 10px 20px;
      background: #e53e3e;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .logout-btn:hover {
      background: #c53030;
      transform: translateY(-2px);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 32px;
    }

    .stat-card {
      background: white;
      padding: 24px;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .stat-icon {
      font-size: 32px;
      background: #f7fafc;
      padding: 12px;
      border-radius: 50%;
    }

    .stat-content h3 {
      margin: 0;
      font-size: 28px;
      font-weight: 700;
      color: #2d3748;
    }

    .stat-content p {
      margin: 4px 0 0 0;
      color: #718096;
      font-size: 14px;
    }

    .action-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
    }

    .action-card {
      background: white;
      padding: 32px;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      cursor: pointer;
      transition: all 0.3s;
      text-align: center;
    }

    .action-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .action-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }

    .action-card h3 {
      margin: 0 0 8px 0;
      color: #2d3748;
      font-size: 20px;
      font-weight: 700;
    }

    .action-card p {
      margin: 0;
      color: #718096;
      line-height: 1.5;
    }

    .welcome-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 32px;
      border-radius: 12px;
      text-align: center;
      margin-bottom: 32px;
    }

    .welcome-card h2 {
      margin: 0 0 8px 0;
      font-size: 24px;
      font-weight: 700;
    }

    .welcome-card p {
      margin: 0;
      opacity: 0.9;
    }

    @media (max-width: 768px) {
      .dashboard-header {
        flex-direction: column;
        gap: 16px;
        text-align: center;
      }

      .action-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  totalStudents = 0;
  totalCourses = 0;
  totalTeachers = 0;

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadStats();
  }

  loadStats(): void {
    this.apiService.getStudents().subscribe(students => {
      this.totalStudents = students.length;
    });

    this.apiService.getCourses().subscribe(courses => {
      this.totalCourses = courses.length;
    });

    this.apiService.getTeachers().subscribe(teachers => {
      this.totalTeachers = teachers.length;
    });
  }

  navigate(path: string): void {
    this.router.navigate([path]);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}