import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from './service/users';
import { Student } from './interfaces/Student';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  selectedUser: Student | undefined;
  constructor(private userService: Users) {}
  users: Student[] = [];

  ngOnInit() {
    this.getUser();
  }

  getUser() {
    this.userService.getUsers().subscribe((data: Student[]) => {
      console.log(data);
      this.users = data;
    });
  }

  addUser(data: Student) {
    if (!this.selectedUser) {
      this.userService.saveUsers(data).subscribe((user: Student) => {
        if (user) {
          this.getUser();
        }
      });
    } else {
      const userData = { ...data, id: this.selectedUser.USER_ID };
      this.userService.updateUser(userData).subscribe((data) => {
        if (data) {
          this.getUser();
        }
      });
    }
  }

  updateUser(data: Student){
    this.userService.updateUser(data).subscribe((data)=>{
      if(data){
        this.getUser();
      }
    })
  }

  deleteUser(data: Student) {
    this.userService.deleteUsers(data).subscribe(() => {
      this.getUser();
    });
  }

  selectUser(id: Student) {
    this.userService.getSelectedUser(id).subscribe((data: Student) => {
      console.log(data);
      this.selectedUser = data;
    });
  }
}
