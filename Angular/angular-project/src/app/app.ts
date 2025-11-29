// import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
// import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { FormsModule, NgForm} from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { User } from "./user/user";

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet, ReactiveFormsModule, FormsModule, NgIf, User],
  imports: [RouterOutlet, User],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'angular-project';

  // name= new FormControl();
  // password = new FormControl();

  // login(){
  //   console.log('Name:', this.name.value);
  //   console.log('Password:', this.password.value);
  // }

  // update(){
  //   this.name.setValue('John Doe');
  //   this.password.setValue('123456');
  //   console.log('Updated Name:', this.name.value);
  //   console.log('Updated Password:', this.password.value);
  // }

  // New Reactive From Example

  // profileForm = new FormGroup({
  //   name: new FormControl('', [Validators.required]),
  //   password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  //   email: new FormControl('', [Validators.required, Validators.email, Validators.maxLength(50), Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$')]),
  // });

  // onSubmit() {
  //   console.log('Form Submitted:', this.profileForm.value);
  // }

  // get name() {
  //   return this.profileForm.get('name');
  // }
  // get password() {
  //   return this.profileForm.get('password');
  // }
  // get email() {
  //   return this.profileForm.get('email');
  // }

  // userDetails:any;
  // addDetails(val:NgForm){
  //   console.log('Form Submitted:', val);
  //   this.userDetails=val
  // }

  // userName = "Moaz"

  // onUserChange(user: string){
  //   this.userName = user;
  // }

  // users : string[] | undefined;

  // handleUsers(users: string[]){
  //   this.users = users;
  // }

  
}
