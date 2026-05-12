import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-check-input',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-check-input.html',
  styleUrl: './form-check-input.css',
})
export class FormCheckInput {
  @Input() formGroup!: FormGroup;
  @Input() controlName!: string;

  @Input() label: string = '';

  get control() {
    return this.formGroup.get(this.controlName);
  }

  get errorMessage(): string {
    if (!this.control || !this.control.errors || !this.control.touched) {
      return '';
    }

    if (this.control.errors['required']) {
      return 'This field is required';
    }

    return 'Invalid field';
  }
}
