import {Component, OnInit} from '@angular/core';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-directives',
  imports: [
    NgForOf
  ],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives implements OnInit {
  public items: string[] = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'];
  public showParagraph: boolean = true;

  ngOnInit() {
    // Initialization logic can go here
  }
}
