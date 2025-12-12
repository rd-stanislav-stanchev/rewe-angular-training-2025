import {Component, Input} from '@angular/core';

export interface IUser {
  username: string;
  email: string;
  id: number;
}

@Component({
    selector: 'user-info',
    templateUrl: './user.html',
    styleUrls: []
})
export class User {
  @Input() user!: IUser;
}
