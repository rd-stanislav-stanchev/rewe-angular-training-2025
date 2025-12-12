import {Component, OnInit} from '@angular/core';
import {IUser, User} from './user';

@Component({
  selector: 'app-user-loader',
  imports: [
    User
  ],
  templateUrl: './user-loader.html',
  styleUrl: './user-loader.css'
})
export class UserLoader implements OnInit {

  protected readonly User = User;

  users: IUser[] = [];

  ngOnInit(): void {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(users => this.users = users);
  }
}
