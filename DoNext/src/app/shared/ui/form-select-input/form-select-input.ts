import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-select-input',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-select-input.html',
  styleUrl: './form-select-input.css',
})
export class FormSelectInput {
  @Input() formGroup!: FormGroup;
  @Input() controlName!: string;

  @Input() label: string = '';
  @Input() placeholder: string = 'Select an option';

  @Input() options: { label: string; value: any }[] = [];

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

    return 'Invalid field';
  }
}
