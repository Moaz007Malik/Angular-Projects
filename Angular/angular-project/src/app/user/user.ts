import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {
  // @Input() user:string = '';
  // @Input() city:string = '';
  // @Input() user: string = '';

    // @Output() getUsers = new EventEmitter();

    // users = ['moaz', 'ali', 'ahmed', 'sara', 'john'];

    // ngOnInit(){
    //   this.getUsers.emit(this.users);
    // }

  users = ['moaz', 'ali', 'ahmed', 'sara', 'john'];

  @Output() myUsers = new EventEmitter();

  // Method 1
  // ngOnInit(){
  //   this.myUsers.emit(this.users)
  // }

  // Method 2
  // loadData(){
  //   this.myUsers.emit(this.users)
  // }

  
}
