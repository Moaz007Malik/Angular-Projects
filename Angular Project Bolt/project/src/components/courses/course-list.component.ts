import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { SearchService } from '../../services/search.service';
import { Course } from '../../models/course.model';
import { Teacher } from '../../models/teacher.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Courses Management</h1>
        <button (click)="addCourse()" class="btn-primary">Add New Course</button>
      </div>

      <div class="search-section">
        <div class="search-box">
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (input)="onSearch()"
            placeholder="Search by name, code, or ID..."
            class="search-input"
          />
          <div class="search-icon">🔍</div>
        </div>
      </div>

      <div class="courses-grid">
        <div *ngFor="let course of filteredCourses" class="course-card">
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
              <span class="label">Enrolled Students:</span>
              <span class="value">{{ course.enrolledStudents.length }}/{{ course.maxStudents }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Teacher:</span>
              <span class="value">{{ getTeacherName(course.teacherId) || 'Not assigned' }}</span>
            </div>
          </div>

          <div class="course-description">
            <p>{{ course.description }}</p>
          </div>

          <div class="card-actions">
            <button (click)="viewStudents(course)" class="btn-secondary">View Students</button>
            <button (click)="editCourse(course)" class="btn-outline">Edit</button>
            <button (click)="deleteCourse(course)" class="btn-danger">Delete</button>
          </div>
        </div>
      </div>

      <div *ngIf="filteredCourses.length === 0" class="empty-state">
        <div class="empty-icon">📚</div>
        <h3>No courses found</h3>
        <p>{{ searchQuery ? 'Try adjusting your search criteria' : 'Start by adding your first course' }}</p>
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
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
    }

    .page-header h1 {
      margin: 0;
      color: #2d3748;
      font-size: 32px;
      font-weight: 700;
    }

    .btn-primary {
      padding: 12px 24px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
    }

    .search-section {
      margin-bottom: 32px;
    }

    .search-box {
      position: relative;
      max-width: 400px;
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
      gap: 8px;
      flex-wrap: wrap;
    }

    .btn-secondary {
      padding: 8px 16px;
      background: #edf2f7;
      color: #4a5568;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-secondary:hover {
      background: #e2e8f0;
    }

    .btn-outline {
      padding: 8px 16px;
      background: transparent;
      color: #667eea;
      border: 2px solid #667eea;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-outline:hover {
      background: #667eea;
      color: white;
    }

    .btn-danger {
      padding: 8px 16px;
      background: #e53e3e;
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-danger:hover {
      background: #c53030;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: #718096;
    }

    .empty-icon {
      font-size: 64px;
      margin-bottom: 16px;
    }

    .empty-state h3 {
      margin: 0 0 8px 0;
      color: #4a5568;
      font-size: 20px;
    }

    .empty-state p {
      margin: 0;
      font-size: 16px;
    }

    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
        gap: 16px;
        text-align: center;
      }

      .courses-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];
  teachers: Teacher[] = [];
  searchQuery = '';

  constructor(
    private apiService: ApiService,
    private searchService: SearchService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCourses();
    this.loadTeachers();
  }

  loadCourses(): void {
    this.apiService.getCourses().subscribe(courses => {
      this.courses = courses;
      this.filteredCourses = courses;
    });
  }

  loadTeachers(): void {
    this.apiService.getTeachers().subscribe(teachers => {
      this.teachers = teachers;
    });
  }

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.searchService.searchCourses(this.searchQuery).subscribe(results => {
        this.filteredCourses = results;
      });
    } else {
      this.filteredCourses = this.courses;
    }
  }

  getTeacherName(teacherId?: string): string {
    if (!teacherId) return '';
    const teacher = this.teachers.find(t => t.id === teacherId);
    return teacher ? teacher.name : '';
  }

  addCourse(): void {
    this.router.navigate(['/courses/add']);
  }

  editCourse(course: Course): void {
    this.router.navigate(['/courses/edit', course.id]);
  }

  viewStudents(course: Course): void {
    this.router.navigate(['/courses', course.id, 'students']);
  }

  deleteCourse(course: Course): void {
    if (confirm(`Are you sure you want to delete ${course.name}?`)) {
      this.apiService.deleteCourse(course.id).subscribe(() => {
        this.loadCourses();
      });
    }
  }
}