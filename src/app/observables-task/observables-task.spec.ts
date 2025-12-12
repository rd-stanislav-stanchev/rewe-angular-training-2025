import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObservablesTask } from './observables-task';

describe('ObservablesTask', () => {
  let component: ObservablesTask;
  let fixture: ComponentFixture<ObservablesTask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObservablesTask]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObservablesTask);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
