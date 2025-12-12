import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';

import {Subscription} from 'rxjs';

// Build a form with the following fields:
//   -Full Name – required, minimum 3 characters
// - Email – required, must be a valid email
// - Password – required, minimum 6 characters
// - Confirm Password – required, must match Password
// - Age – optional, must be ≥ 18 if provided
// “Full name is required”
// “Email is invalid”
// “Passwords do not match”, etc.
//   Enhancements:
// Disable the Submit button if the form is invalid.
//   Add a Reset button.


@Component({
  selector: 'app-form-validation',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './form-validation.html',
  styleUrl: './form-validation.css'
})
export class FormValidation implements OnInit, OnDestroy {
  private formBuilder = inject(FormBuilder);
  private subscription = new Subscription();

  profileForm = this.formBuilder.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', [Validators.required]],
    age: ['', [Validators.min(18)]],
    address: this.formBuilder.group({
      street: ['', [Validators.required]],
      city: ['', [Validators.required]],
      zip: ['', [Validators.required, Validators.pattern('[0-9]{5}')]],
    })
  });

  onReset() {
    this.profileForm.reset();
  }

  ngOnInit(): void {
    this.subscription.add(this.profileForm.valueChanges
      .subscribe(() => {
      }));
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  protected doPasswordsMatch() {
    let passwordValue = this.profileForm.get('password')?.value;
    let confirmPasswordValue = this.profileForm.get('confirmPassword')?.value;
    return passwordValue === confirmPasswordValue;
  }

  isControlInvalid(controlName: string): boolean {
    const control = this.profileForm.get(controlName);
    return control?.touched && control?.invalid || false;
  }

  isFormInvalid(): boolean {
    return this.profileForm.invalid || !this.doPasswordsMatch();
  }
}
