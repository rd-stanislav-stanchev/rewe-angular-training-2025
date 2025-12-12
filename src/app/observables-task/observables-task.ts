import {Component, OnInit} from '@angular/core';
import {DataService, Todo} from './DataService';
import {CommonModule} from '@angular/common';
import {Observable} from 'rxjs';

// Get user info using:
//   A service
// An observable
//
// return this.http.get<Post>(`${this.apiUrl}/posts/${randomId}`)
//
// private apiUrl = 'https://jsonplaceholder.typicode.com';
// 1 new app
// 2 new component
// 3 new service
// 4 import http module and use it
// 5 new method in service that returns an observable
// 6 subscribe to that observable in the component
// 7 display the data that comes from the http request (from the observable)


@Component({
  selector: 'app-observables-task',
  imports: [
    CommonModule
  ],
  templateUrl: './observables-task.html',
  styleUrl: './observables-task.css'
})
export class ObservablesTask {
  todo$: Observable<Todo>;
  constructor(private dataService: DataService) {
    this.todo$ = this.dataService.getData().pipe(

    );
  }

}
