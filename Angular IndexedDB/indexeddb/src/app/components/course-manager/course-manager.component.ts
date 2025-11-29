import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService, Course } from '../../services/course.service';

@Component({
  standalone: true,
  selector: 'app-course-manager',
  imports: [CommonModule, FormsModule],
  templateUrl: './course-manager.component.html',
  styleUrls: ['./course-manager.component.css'],
})
export class CourseManagerComponent {
  courses: Course[] = [];
  formData: Course = { name: '', code: '', teacher: '', semester: '' };
  isEdit = false;

  constructor(private courseService: CourseService) {
    this.loadCourses();
  }

async loadCourses() {
  this.courses = await this.courseService.getAllCourses();

  if (this.courses.length === 0) {
    await this.courseService.addCourse({
      name: 'Sample Course',
      code: 'SC101',
      teacher: 'Jane Doe',
      semester: 'Fall 2025',
    });
    this.courses = await this.courseService.getAllCourses();
  }
}

  async submit() {
    if (this.isEdit && this.formData.id !== undefined) {
      await this.courseService.updateCourse(this.formData);
    } else {
      await this.courseService.addCourse(this.formData);
    }
    this.resetForm();
    this.loadCourses();
  }

  edit(course: Course) {
    this.formData = { ...course };
    this.isEdit = true;
  }

  async delete(id?: number) {
    if (!id) return;
    await this.courseService.deleteCourse(id);
    this.loadCourses();
  }

  resetForm() {
    this.formData = { name: '', code: '', teacher: '', semester: '' };
    this.isEdit = false;
  }
}
