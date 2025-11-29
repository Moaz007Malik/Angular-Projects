import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CourseService } from './services/course.service';
import { CourseManagerComponent } from './components/course-manager/course-manager.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CourseManagerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  constructor(private courseService: CourseService) {}
  title = 'indexeddb';

  async ngOnInit() {
    this.courseService.getAllCourses().then((courses) => console.log(courses));

    const courses = this.courseService.getAllCourses();
    console.log(courses);
  }
}
