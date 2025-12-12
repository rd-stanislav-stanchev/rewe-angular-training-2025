import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {EmojifyPipe} from './emojify-pipe-pipe';
import {Dashboard} from './dashboard/dashboard';
import {NgIf} from '@angular/common';
import {Directives} from './directives/directives';
import {UserLoader} from './user-loader/user-loader';
import {User} from './user-loader/user';
import {ObservablesTask} from './observables-task/observables-task';
import {FormValidation} from './form-validation/form-validation';

@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    EmojifyPipe,
    Dashboard,
    NgIf,
    Directives,
    UserLoader,
    User,
    ObservablesTask,
    FormValidation
  ],
  templateUrl: './app.html'
})
export class App {
  public flag: boolean = false;
  public todos: string[] = [];
  public onClick(inputElement: HTMLInputElement) {
    this.todos.push(inputElement.value);
    inputElement.value = '';
  }

  protected readonly document = document;
  protected readonly Date = Date;
}
