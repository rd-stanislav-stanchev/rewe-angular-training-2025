import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient) {}

  getData(): Observable<Todo> {
    return this.http.get<Todo>(`${this.apiUrl}/todos/1`);
  }
}

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
