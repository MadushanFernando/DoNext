import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgxsmkDatepickerComponent } from 'ngxsmk-datepicker';

@Component({
  selector: 'app-form-date-input',
  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './form-date-input.html',
  styleUrl: './form-date-input.css',
})
export class FormDateInput {
  @Input() formGroup!: FormGroup;
  @Input() controlName!: string;

  @Input() label: string = '';
  @Input() placeholder: string = '';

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

    return 'Invalid date';
  }
}
