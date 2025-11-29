// src/app/services/course.service.ts
import { Injectable } from '@angular/core';
import { getDB } from '../db/indexed-db';

export interface Course {
  id?: number;
  name: string;
  code: string;
  teacher: string;
  semester: string;
}

@Injectable({ providedIn: 'root' })
export class CourseService {
  async addCourse(course: Course): Promise<number> {
    return getDB().then((db) => db.add('courses', course));
  }
  async getAllCourses(): Promise<Course[]> {
    return getDB().then((db) => db.getAll('courses'));
  }

  async getCourseById(id: number): Promise<Course | undefined> {
    const db = await getDB();
    return db.get('courses', id);
  }

  async updateCourse(course: Course): Promise<void> {
    const db = await getDB();
    await db.put('courses', course);
    console.log('[UPDATE] Course updated:', course);
  }

  async deleteCourse(id: number): Promise<void> {
    const db = await getDB();
    await db.delete('courses', id);
    console.log('[DELETE] Course deleted ID:', id);
  }
}
