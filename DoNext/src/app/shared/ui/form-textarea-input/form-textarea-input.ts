import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-textarea-input',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-textarea-input.html',
  styleUrl: './form-textarea-input.css',
})
export class FormTextareaInput {
  @Input() formGroup!: FormGroup;
  @Input() controlName!: string;

  @Input() placeholder: string = '';
  @Input() label: string = '';

  @Input() rows: number = 4;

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

    return 'Invalid field';
  }
}
