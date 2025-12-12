import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserLoader } from './user-loader';

describe('UserLoader', () => {
  let component: UserLoader;
  let fixture: ComponentFixture<UserLoader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserLoader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserLoader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
