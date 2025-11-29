import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { SearchService } from '../../services/search.service';
import { ApiService } from '../../services/api.service';
import { Teacher } from '../../models/teacher.model';
import { Course } from '../../models/course.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-my-teachers',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>My Teachers</h1>
        <p>View your course instructors</p>
      </div>

      <div class="teachers-grid" *ngIf="myTeachers.length > 0">
        <div *ngFor="let teacher of myTeachers" class="teacher-card">
          <div class="teacher-header">
            <div class="teacher-avatar">{{ getInitials(teacher.name) }}</div>
            <div class="teacher-info">
              <h3>{{ teacher.name }}</h3>
              <p class="teacher-id">ID: {{ teacher.id }}</p>
            </div>
          </div>
          
          <div class="teacher-details">
            <div class="detail-item">
              <span class="label">Email:</span>
              <span class="value">{{ teacher.email }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Department:</span>
              <span class="value">{{ teacher.department }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Specialization:</span>
              <span class="value">{{ teacher.specialization }}</span>
            </div>
          </div>

          <div class="shared-courses">
            <h4>Courses with this teacher:</h4>
            <div class="course-tags">
              <span *ngFor="let course of getSharedCourses(teacher)" class="course-tag">
                {{ course.name }} ({{ course.code }})
              </span>
            </div>
          </div>

          <div class="card-actions">
            <button (click)="viewTeacherDetails(teacher)" class="btn-primary">View Profile</button>
            <button (click)="contactTeacher(teacher)" class="btn-secondary">Contact</button>
          </div>
        </div>
      </div>

      <div *ngIf="myTeachers.length === 0" class="empty-state">
        <div class="empty-icon">👨‍🏫</div>
        <h3>No teachers found</h3>
        <p>You don't have any assigned teachers yet. This happens when you enroll in courses with assigned instructors.</p>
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

    .teachers-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 24px;
    }

    .teacher-card {
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      transition: all 0.3s;
    }

    .teacher-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .teacher-header {
      display: flex;
      align-items: center;
      margin-bottom: 20px;
    }

    .teacher-avatar {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: linear-gradient(135deg, #3182ce 0%, #2b6cb0 100%);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 18px;
      margin-right: 16px;
    }

    .teacher-info h3 {
      margin: 0;
      color: #2d3748;
      font-size: 18px;
      font-weight: 700;
    }

    .teacher-id {
      margin: 4px 0 0 0;
      color: #718096;
      font-size: 14px;
    }

    .teacher-details {
      margin-bottom: 20px;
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

    .shared-courses {
      margin-bottom: 20px;
      padding: 16px;
      background: #f7fafc;
      border-radius: 8px;
    }

    .shared-courses h4 {
      margin: 0 0 12px 0;
      color: #2d3748;
      font-size: 14px;
      font-weight: 600;
    }

    .course-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .course-tag {
      display: inline-block;
      padding: 4px 8px;
      background: #667eea;
      color: white;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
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
      .teachers-grid {
        grid-template-columns: 1fr;
      }

      .card-actions {
        flex-direction: column;
      }
    }
  `]
})
export class MyTeachersComponent implements OnInit {
  currentUser: User | null = null;
  myTeachers: Teacher[] = [];
  myCourses: Course[] = [];

  constructor(
    private authService: AuthService,
    private searchService: SearchService,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.loadMyTeachers();
    this.loadMyCourses();
  }

  loadMyTeachers(): void {
    if (this.currentUser?.id) {
      this.apiService.getStudents().subscribe(students => {
        const student = students.find(s => s.userId === this.currentUser?.id);
        if (student) {
          this.searchService.getStudentTeachers(student.id).subscribe(teachers => {
            this.myTeachers = teachers;
          });
        }
      });
    }
  }

  loadMyCourses(): void {
    if (this.currentUser?.id) {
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

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  getSharedCourses(teacher: Teacher): Course[] {
    return this.myCourses.filter(course => course.teacherId === teacher.id);
  }

  viewTeacherDetails(teacher: Teacher): void {
    console.log('View teacher details:', teacher);
  }

  contactTeacher(teacher: Teacher): void {
    console.log('Contact teacher:', teacher);
  }

  goToRegistration(): void {
    console.log('Navigate to course registration');
  }
}