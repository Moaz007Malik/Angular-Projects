import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SearchService } from '../../services/search.service';
import { Student } from '../../models/student.model';
import { Course } from '../../models/course.model';
import { Teacher } from '../../models/teacher.model';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Universal Search</h1>
        <p>Search for students, courses, and teachers</p>
      </div>

      <div class="search-section">
        <div class="search-box">
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (input)="onSearch()"
            placeholder="Search by name, ID, email, or code..."
            class="search-input"
          />
          <div class="search-icon">🔍</div>
        </div>
        
        <div class="search-filters">
          <button 
            (click)="setFilter('all')" 
            [class.active]="activeFilter === 'all'"
            class="filter-btn"
          >
            All
          </button>
          <button 
            (click)="setFilter('students')" 
            [class.active]="activeFilter === 'students'"
            class="filter-btn"
          >
            Students
          </button>
          <button 
            (click)="setFilter('courses')" 
            [class.active]="activeFilter === 'courses'"
            class="filter-btn"
          >
            Courses
          </button>
          <button 
            (click)="setFilter('teachers')" 
            [class.active]="activeFilter === 'teachers'"
            class="filter-btn"
          >
            Teachers
          </button>
        </div>
      </div>

      <div class="results-section" *ngIf="searchQuery">
        <!-- Students Results -->
        <div *ngIf="(activeFilter === 'all' || activeFilter === 'students') && studentResults.length > 0" class="results-group">
          <h2>Students ({{ studentResults.length }})</h2>
          <div class="results-grid">
            <div *ngFor="let student of studentResults" class="result-card student-card">
              <div class="result-header">
                <div class="result-avatar student-avatar">{{ getInitials(student.name) }}</div>
                <div class="result-info">
                  <h3>{{ student.name }}</h3>
                  <p class="result-id">ID: {{ student.id }}</p>
                  <p class="result-email">{{ student.email }}</p>
                </div>
              </div>
              <div class="result-actions">
                <button (click)="viewStudentDetails(student)" class="btn-view">View Details</button>
                <button (click)="viewStudentCourses(student)" class="btn-secondary">View Courses</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Courses Results -->
        <div *ngIf="(activeFilter === 'all' || activeFilter === 'courses') && courseResults.length > 0" class="results-group">
          <h2>Courses ({{ courseResults.length }})</h2>
          <div class="results-grid">
            <div *ngFor="let course of courseResults" class="result-card course-card">
              <div class="result-header">
                <div class="result-avatar course-avatar">📚</div>
                <div class="result-info">
                  <h3>{{ course.name }}</h3>
                  <p class="result-id">{{ course.code }}</p>
                  <p class="result-credits">{{ course.credits }} Credits</p>
                </div>
              </div>
              <div class="result-meta">
                <span class="enrollment">{{ course.enrolledStudents.length }}/{{ course.maxStudents }} enrolled</span>
              </div>
              <div class="result-actions">
                <button (click)="viewCourseDetails(course)" class="btn-view">View Details</button>
                <button (click)="viewCourseStudents(course)" class="btn-secondary">View Students</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Teachers Results -->
        <div *ngIf="(activeFilter === 'all' || activeFilter === 'teachers') && teacherResults.length > 0" class="results-group">
          <h2>Teachers ({{ teacherResults.length }})</h2>
          <div class="results-grid">
            <div *ngFor="let teacher of teacherResults" class="result-card teacher-card">
              <div class="result-header">
                <div class="result-avatar teacher-avatar">{{ getInitials(teacher.name) }}</div>
                <div class="result-info">
                  <h3>{{ teacher.name }}</h3>
                  <p class="result-id">ID: {{ teacher.id }}</p>
                  <p class="result-department">{{ teacher.department }}</p>
                </div>
              </div>
              <div class="result-meta">
                <span class="specialization">{{ teacher.specialization }}</span>
              </div>
              <div class="result-actions">
                <button (click)="viewTeacherDetails(teacher)" class="btn-view">View Details</button>
                <button (click)="viewTeacherCourses(teacher)" class="btn-secondary">View Courses</button>
              </div>
            </div>
          </div>
        </div>

        <!-- No Results -->
        <div *ngIf="hasSearched && !hasResults" class="no-results">
          <div class="no-results-icon">🔍</div>
          <h3>No results found</h3>
          <p>Try adjusting your search terms or filters</p>
        </div>
      </div>

      <div *ngIf="!searchQuery" class="search-help">
        <div class="help-icon">💡</div>
        <h3>Search Tips</h3>
        <ul>
          <li>Search by name, ID, email, or course code</li>
          <li>Use filters to narrow down results</li>
          <li>Search is case-insensitive</li>
          <li>Partial matches are supported</li>
        </ul>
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
      max-width: 600px;
      margin: 0 auto 24px auto;
    }

    .search-input {
      width: 100%;
      padding: 16px 20px 16px 56px;
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      font-size: 18px;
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
      left: 20px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 20px;
      color: #718096;
    }

    .search-filters {
      display: flex;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 10px 20px;
      background: white;
      color: #4a5568;
      border: 2px solid #e2e8f0;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .filter-btn:hover {
      border-color: #667eea;
      color: #667eea;
    }

    .filter-btn.active {
      background: #667eea;
      color: white;
      border-color: #667eea;
    }

    .results-section {
      margin-bottom: 32px;
    }

    .results-group {
      margin-bottom: 32px;
    }

    .results-group h2 {
      margin: 0 0 16px 0;
      color: #2d3748;
      font-size: 24px;
      font-weight: 700;
      padding-bottom: 8px;
      border-bottom: 2px solid #e2e8f0;
    }

    .results-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 20px;
    }

    .result-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      transition: all 0.3s;
    }

    .result-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .result-header {
      display: flex;
      align-items: center;
      margin-bottom: 12px;
    }

    .result-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 16px;
      margin-right: 12px;
    }

    .student-avatar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .course-avatar {
      background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
      color: white;
      font-size: 20px;
    }

    .teacher-avatar {
      background: linear-gradient(135deg, #3182ce 0%, #2b6cb0 100%);
      color: white;
    }

    .result-info h3 {
      margin: 0;
      color: #2d3748;
      font-size: 16px;
      font-weight: 700;
    }

    .result-id, .result-email, .result-credits, .result-department {
      margin: 2px 0 0 0;
      color: #718096;
      font-size: 14px;
    }

    .result-meta {
      margin-bottom: 12px;
    }

    .enrollment, .specialization {
      display: inline-block;
      padding: 4px 8px;
      background: #edf2f7;
      color: #4a5568;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 600;
    }

    .result-actions {
      display: flex;
      gap: 8px;
    }

    .btn-view {
      padding: 8px 16px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-view:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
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

    .no-results {
      text-align: center;
      padding: 60px 20px;
      color: #718096;
    }

    .no-results-icon {
      font-size: 64px;
      margin-bottom: 16px;
    }

    .no-results h3 {
      margin: 0 0 8px 0;
      color: #4a5568;
      font-size: 20px;
    }

    .no-results p {
      margin: 0;
      font-size: 16px;
    }

    .search-help {
      text-align: center;
      padding: 40px 20px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .help-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }

    .search-help h3 {
      margin: 0 0 16px 0;
      color: #2d3748;
      font-size: 20px;
    }

    .search-help ul {
      list-style: none;
      padding: 0;
      margin: 0;
      text-align: left;
      max-width: 400px;
      margin: 0 auto;
    }

    .search-help li {
      padding: 8px 0;
      color: #4a5568;
      border-bottom: 1px solid #e2e8f0;
    }

    .search-help li:last-child {
      border-bottom: none;
    }

    @media (max-width: 768px) {
      .results-grid {
        grid-template-columns: 1fr;
      }

      .search-filters {
        justify-content: center;
      }

      .filter-btn {
        padding: 8px 16px;
        font-size: 14px;
      }
    }
  `]
})
export class SearchComponent {
  searchQuery = '';
  activeFilter = 'all';
  hasSearched = false;

  studentResults: Student[] = [];
  courseResults: Course[] = [];
  teacherResults: Teacher[] = [];

  constructor(
    private searchService: SearchService,
    private router: Router
  ) {}

  onSearch(): void {
    if (!this.searchQuery.trim()) {
      this.clearResults();
      return;
    }

    this.hasSearched = true;

    if (this.activeFilter === 'all' || this.activeFilter === 'students') {
      this.searchService.searchStudents(this.searchQuery).subscribe(results => {
        this.studentResults = results;
      });
    }

    if (this.activeFilter === 'all' || this.activeFilter === 'courses') {
      this.searchService.searchCourses(this.searchQuery).subscribe(results => {
        this.courseResults = results;
      });
    }

    if (this.activeFilter === 'all' || this.activeFilter === 'teachers') {
      this.searchService.searchTeachers(this.searchQuery).subscribe(results => {
        this.teacherResults = results;
      });
    }
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
    this.clearResults();
    if (this.searchQuery.trim()) {
      this.onSearch();
    }
  }

  clearResults(): void {
    this.studentResults = [];
    this.courseResults = [];
    this.teacherResults = [];
  }

  get hasResults(): boolean {
    return this.studentResults.length > 0 || 
           this.courseResults.length > 0 || 
           this.teacherResults.length > 0;
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  // Navigation methods
  viewStudentDetails(student: Student): void {
    this.router.navigate(['/students', student.id]);
  }

  viewStudentCourses(student: Student): void {
    this.router.navigate(['/students', student.id, 'courses']);
  }

  viewCourseDetails(course: Course): void {
    this.router.navigate(['/courses', course.id]);
  }

  viewCourseStudents(course: Course): void {
    this.router.navigate(['/courses', course.id, 'students']);
  }

  viewTeacherDetails(teacher: Teacher): void {
    this.router.navigate(['/teachers', teacher.id]);
  }

  viewTeacherCourses(teacher: Teacher): void {
    this.router.navigate(['/teachers', teacher.id, 'courses']);
  }
}