import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="nav-brand">
        <h2>University Management</h2>
      </div>
      
      <div class="nav-links" *ngIf="currentUser">
        <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
        
        <!-- Admin Navigation -->
        <div *ngIf="currentUser.role === 'admin'" class="nav-group">
          <a routerLink="/students" routerLinkActive="active">Students</a>
          <a routerLink="/courses" routerLinkActive="active">Courses</a>
          <a routerLink="/teachers" routerLinkActive="active">Teachers</a>
          <a routerLink="/search" routerLinkActive="active">Search</a>
        </div>
        
        <!-- Student Navigation -->
        <div *ngIf="currentUser.role === 'student'" class="nav-group">
          <a routerLink="/my-courses" routerLinkActive="active">My Courses</a>
          <a routerLink="/course-registration" routerLinkActive="active">Register</a>
          <a routerLink="/my-teachers" routerLinkActive="active">My Teachers</a>
        </div>
        
        <!-- Teacher Navigation -->
        <div *ngIf="currentUser.role === 'teacher'" class="nav-group">
          <a routerLink="/my-teaching" routerLinkActive="active">My Courses</a>
          <a routerLink="/my-students" routerLinkActive="active">My Students</a>
          <a routerLink="/course-management" routerLinkActive="active">Management</a>
        </div>
      </div>
      
      <div class="nav-user" *ngIf="currentUser">
        <span class="user-name">{{ currentUser.name }}</span>
        <button (click)="logout()" class="logout-btn">Logout</button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: white;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      padding: 0 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .nav-brand h2 {
      margin: 0;
      color: #2d3748;
      font-size: 24px;
      font-weight: 700;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 32px;
    }

    .nav-group {
      display: flex;
      gap: 24px;
    }

    .nav-links a {
      text-decoration: none;
      color: #4a5568;
      font-weight: 600;
      padding: 8px 16px;
      border-radius: 6px;
      transition: all 0.2s;
    }

    .nav-links a:hover {
      color: #667eea;
      background: #edf2f7;
    }

    .nav-links a.active {
      color: #667eea;
      background: #edf2f7;
    }

    .nav-user {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .user-name {
      color: #4a5568;
      font-weight: 600;
    }

    .logout-btn {
      padding: 8px 16px;
      background: #e53e3e;
      color: white;
      border: none;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .logout-btn:hover {
      background: #c53030;
    }

    @media (max-width: 768px) {
      .navbar {
        flex-direction: column;
        height: auto;
        padding: 16px;
        gap: 16px;
      }

      .nav-links {
        flex-wrap: wrap;
        justify-content: center;
        gap: 16px;
      }

      .nav-group {
        gap: 16px;
      }
    }
  `]
})
export class NavigationComponent implements OnInit {
  currentUser: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}