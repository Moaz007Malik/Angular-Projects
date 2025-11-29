import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Course } from '../../models/course.model';
import { Student } from '../../models/student.model';
import { Teacher } from '../../models/teacher.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-course-registration',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Course Registration</h1>
        <p>Register for available courses</p>
      </div>

      <div class="search-section">
        <div class="search-box">
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (input)="filterCourses()"
            placeholder="Search courses by name or code..."
            class="search-input"
          />
          <div class="search-icon">🔍</div>
        </div>
      </div>

      <div class="courses-grid" *ngIf="filteredCourses.length > 0">
        <div *ngFor="let course of filteredCourses" class="course-card">
          <div class="course-header">
            <div class="course-icon">📚</div>
            <div class="course-info">
              <h3>{{ course.name }}</h3>
              <p class="course-code">{{ course.code }}</p>
            </div>
            <div class="enrollment-status" [class]="getEnrollmentStatusClass(course)">
              {{ getEnrollmentStatus(course) }}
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
              <span class="label">Available Spots:</span>
              <span class="value">{{ course.maxStudents - course.enrolledStudents.length }}/{{ course.maxStudents }}</span>
            </div>
          </div>

          <div class="course-description">
            <p>{{ course.description }}</p>
          </div>

          <div class="card-actions">
            <button 
              *ngIf="!isEnrolled(course) && !isFull(course)"
              (click)="registerForCourse(course)" 
              class="btn-primary"
              [disabled]="registering"
            >
              {{ registering ? 'Registering...' : 'Register' }}
            </button>
            <button 
              *ngIf="isEnrolled(course)"
              (click)="unregisterFromCourse(course)" 
              class="btn-danger"
              [disabled]="registering"
            >
              {{ registering ? 'Processing...' : 'Unregister' }}
            </button>
            <button 
              *ngIf="isFull(course) && !isEnrolled(course)"
              class="btn-disabled"
              disabled
            >
              Course Full
            </button>
            <button (click)="viewCourseDetails(course)" class="btn-secondary">View Details</button>
          </div>
        </div>
      </div>

      <div *ngIf="filteredCourses.length === 0" class="empty-state">
        <div class="empty-icon">📚</div>
        <h3>No courses available</h3>
        <p>{{ searchQuery ? 'No courses match your search criteria' : 'There are no courses available for registration at this time' }}</p>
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

    .search-section {
      margin-bottom: 32px;
    }

    .search-box {
      position: relative;
      max-width: 400px;
      margin: 0 auto;
    }

    .search-input {
      width: 100%;
      padding: 12px 16px 12px 48px;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      font-size: 16px;
      transition: all 0.2s;
      box-sizing: border-box;
    }

    .search-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .search-icon {
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 16px;
      color: #718096;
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
      position: relative;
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

    .course-info {
      flex: 1;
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

    .enrollment-status {
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .status-enrolled {
      background: #c6f6d5;
      color: #38a169;
    }

    .status-available {
      background: #bee3f8;
      color: #3182ce;
    }

    .status-full {
      background: #fed7d7;
      color: #c53030;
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

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
    }

    .btn-primary:disabled {
      opacity: 0.7;
      cursor: not-allowed;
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
    }

    .btn-secondary:hover {
      background: #e2e8f0;
    }

    .btn-danger {
      padding: 10px 20px;
      background: #e53e3e;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      flex: 1;
    }

    .btn-danger:hover:not(:disabled) {
      background: #c53030;
    }

    .btn-danger:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .btn-disabled {
      padding: 10px 20px;
      background: #e2e8f0;
      color: #a0aec0;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: not-allowed;
      flex: 1;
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
      margin: 0;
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
export class CourseRegistrationComponent implements OnInit {
  currentUser: User | null = null;
  currentStudent: Student | null = null;
  allCourses: Course[] = [];
  filteredCourses: Course[] = [];
  teachers: Teacher[] = [];
  searchQuery = '';
  registering = false;

  constructor(
    private authService: AuthService,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadCurrentStudent();
    this.loadCourses();
    this.loadTeachers();
  }

  loadCurrentStudent(): void {
    if (this.currentUser?.id) {
      this.apiService.getStudents().subscribe(students => {
        this.currentStudent = students.find(s => s.userId === this.currentUser?.id) || null;
      });
    }
  }

  loadCourses(): void {
    this.apiService.getCourses().subscribe(courses => {
      this.allCourses = courses;
      this.filteredCourses = courses;
    });
  }

  loadTeachers(): void {
    this.apiService.getTeachers().subscribe(teachers => {
      this.teachers = teachers;
    });
  }

  filterCourses(): void {
    if (this.searchQuery.trim()) {
      this.filteredCourses = this.allCourses.filter(course =>
        course.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        course.code.toLowerCase().includes(this.searchQuery.toLowerCase())
      );
    } else {
      this.filteredCourses = this.allCourses;
    }
  }

  isEnrolled(course: Course): boolean {
    return this.currentStudent ? 
      this.currentStudent.registeredCourses.includes(course.id) : false;
  }

  isFull(course: Course): boolean {
    return course.enrolledStudents.length >= course.maxStudents;
  }

  getEnrollmentStatus(course: Course): string {
    if (this.isEnrolled(course)) return 'Enrolled';
    if (this.isFull(course)) return 'Full';
    return 'Available';
  }

  getEnrollmentStatusClass(course: Course): string {
    if (this.isEnrolled(course)) return 'status-enrolled';
    if (this.isFull(course)) return 'status-full';
    return 'status-available';
  }

  getTeacherName(teacherId?: string): string {
    if (!teacherId) return '';
    const teacher = this.teachers.find(t => t.id === teacherId);
    return teacher ? teacher.name : '';
  }

  registerForCourse(course: Course): void {
    if (!this.currentStudent || this.registering) return;

    this.registering = true;
    this.apiService.registerStudentToCourse(this.currentStudent.id, course.id).subscribe({
      next: () => {
        this.registering = false;
        console.log(`Successfully registered for ${course.name}`);
      },
      error: () => {
        this.registering = false;
        console.error('Registration failed');
      }
    });
  }

  unregisterFromCourse(course: Course): void {
    if (!this.currentStudent || this.registering) return;

    if (confirm(`Are you sure you want to unregister from ${course.name}?`)) {
      this.registering = true;
      // Note: You'll need to implement unregister method in ApiService
      console.log(`Unregistering from ${course.name}`);
      this.registering = false;
    }
  }

  viewCourseDetails(course: Course): void {
    console.log('View course details:', course);
  }
}