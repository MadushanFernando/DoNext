import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-input',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './form-input.html',
  styleUrl: './form-input.css',
})
export class FormInput {
  @Input() formGroup!: FormGroup;
  @Input() controlName!: string;

  @Input() type: string = 'text';
  @Input() placeholder: string = '';
  @Input() label: string = '';

  @Input() errors: { [key: string]: string } = {};

  get control() {
    return this.formGroup.get(this.controlName);
  }

  get errorMessage(): string {

    if (!this.control || !this.control.errors || !this.control.touched) {
      return '';
    }

    const errors = this.control.errors;

    if (errors['required']) {
      return 'This field is required';
    }

    if (errors['minlength']) {
      return `Minimum ${errors['minlength'].requiredLength} characters required`;
    }

    if (errors['maxlength']) {
      return `Maximum ${errors['maxlength'].requiredLength} characters allowed`;
    }

    if (errors['email']) {
      return 'Invalid email format';
    }

    return 'Invalid field';
  }
}
