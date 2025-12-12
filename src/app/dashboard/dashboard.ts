import { Component } from '@angular/core';
import {CurrencyPipe, UpperCasePipe} from '@angular/common';
import {SplitPipe} from './split-pipe';

@Component({
  selector: 'app-dashboard',
  imports: [
    UpperCasePipe,
    CurrencyPipe,
    SplitPipe
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  public user = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@email.com',
    creditAmount: 4321,
    age: 300
  }
}
