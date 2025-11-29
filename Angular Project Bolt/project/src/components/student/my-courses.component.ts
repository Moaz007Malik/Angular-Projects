import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { SearchService } from '../../services/search.service';
import { ApiService } from '../../services/api.service';
import { Course } from '../../models/course.model';
import { Teacher } from '../../models/teacher.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-my-courses',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>My Courses</h1>
        <p>View your enrolled courses and instructors</p>
      </div>

      <div class="courses-grid" *ngIf="myCourses.length > 0">
        <div *ngFor="let course of myCourses" class="course-card">
          <div class="course-header">
            <div class="course-icon">📚</div>
            <div class="course-info">
              <h3>{{ course.name }}</h3>
              <p class="course-code">{{ course.code }}</p>
            </div>
          </div>
          
          <div class="course-details">
            <div class="detail-item">
              <span class="label">Credits:</span>
              <span class="value">{{ course.credits }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Instructor:</span>
              <span class="value">{{ getTeacherName(course.teacherId) || 'Not assigned' }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Enrolled Students:</span>
              <span class="value">{{ course.enrolledStudents.length }}/{{ course.maxStudents }}</span>
            </div>
          </div>

          <div class="course-description">
            <p>{{ course.description }}</p>
          </div>

          <div class="card-actions">
            <button (click)="viewCourseDetails(course)" class="btn-primary">View Details</button>
            <button (click)="viewClassmates(course)" class="btn-secondary">View Classmates</button>
          </div>
        </div>
      </div>

      <div *ngIf="myCourses.length === 0" class="empty-state">
        <div class="empty-icon">📚</div>
        <h3>No courses enrolled</h3>
        <p>You haven't enrolled in any courses yet. Visit the course registration page to get started.</p>
        <button (click)="goToRegistration()" class="btn-primary">Register for Courses</button>
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .page-header {
      text-align: center;
      margin-bottom: 32px;
    }

    .page-header h1 {
      margin: 0 0 8px 0;
      color: #2d3748;
      font-size: 32px;
      font-weight: 700;
    }

    .page-header p {
      margin: 0;
      color: #718096;
      font-size: 18px;
    }

    .courses-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 24px;
    }

    .course-card {
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      transition: all 0.3s;
    }

    .course-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .course-header {
      display: flex;
      align-items: center;
      margin-bottom: 20px;
    }

    .course-icon {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      margin-right: 16px;
    }

    .course-info h3 {
      margin: 0;
      color: #2d3748;
      font-size: 18px;
      font-weight: 700;
    }

    .course-code {
      margin: 4px 0 0 0;
      color: #718096;
      font-size: 14px;
      font-weight: 600;
    }

    .course-details {
      margin-bottom: 16px;
    }

    .detail-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 8px;
    }

    .detail-item:last-child {
      margin-bottom: 0;
    }

    .label {
      color: #718096;
      font-size: 14px;
    }

    .value {
      color: #2d3748;
      font-weight: 600;
      font-size: 14px;
    }

    .course-description {
      margin-bottom: 20px;
      padding: 12px;
      background: #f7fafc;
      border-radius: 6px;
    }

    .course-description p {
      margin: 0;
      color: #4a5568;
      font-size: 14px;
      line-height: 1.5;
    }

    .card-actions {
      display: flex;
      gap: 12px;
    }

    .btn-primary {
      padding: 10px 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      flex: 1;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
    }

    .btn-secondary {
      padding: 10px 20px;
      background: #edf2f7;
      color: #4a5568;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      flex: 1;
    }

    .btn-secondary:hover {
      background: #e2e8f0;
    }

    .empty-state {
      text-align: center;
      padding: 80px 20px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 24px;
    }

    .empty-state h3 {
      margin: 0 0 12px 0;
      color: #2d3748;
      font-size: 24px;
      font-weight: 700;
    }

    .empty-state p {
      margin: 0 0 24px 0;
      color: #718096;
      font-size: 16px;
      line-height: 1.6;
    }

    @media (max-width: 768px) {
      .courses-grid {
        grid-template-columns: 1fr;
      }

      .card-actions {
        flex-direction: column;
      }
    }
  `]
})
export class MyCoursesComponent implements OnInit {
  currentUser: User | null = null;
  myCourses: Course[] = [];
  teachers: Teacher[] = [];

  constructor(
    private authService: AuthService,
    private searchService: SearchService,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadMyCourses();
    this.loadTeachers();
  }

  loadMyCourses(): void {
    if (this.currentUser?.id) {
      // Find student by userId
      this.apiService.getStudents().subscribe(students => {
        const student = students.find(s => s.userId === this.currentUser?.id);
        if (student) {
          this.searchService.getStudentCourses(student.id).subscribe(courses => {
            this.myCourses = courses;
          });
        }
      });
    }
  }

  loadTeachers(): void {
    this.apiService.getTeachers().subscribe(teachers => {
      this.teachers = teachers;
    });
  }

  getTeacherName(teacherId?: string): string {
    if (!teacherId) return '';
    const teacher = this.teachers.find(t => t.id === teacherId);
    return teacher ? teacher.name : '';
  }

  viewCourseDetails(course: Course): void {
    // Navigate to course details
    console.log('View course details:', course);
  }

  viewClassmates(course: Course): void {
    // Navigate to classmates view
    console.log('View classmates for course:', course);
  }

  goToRegistration(): void {
    // Navigate to course registration
    console.log('Navigate to course registration');
  }
}