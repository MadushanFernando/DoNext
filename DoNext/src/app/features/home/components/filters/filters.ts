import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { FormInput } from '../../../../shared/ui/form-input/form-input';
import { FormDateInput } from '../../../../shared/ui/form-date-input/form-date-input';
import { FormSelectInput } from '../../../../shared/ui/form-select-input/form-select-input';
import { FormCheckInput } from '../../../../shared/ui/form-check-input/form-check-input';
import { ToDoTaskQuery, ToDoTaskSortBy } from '../../../../core/models/to-do-task';

@Component({
  selector: 'app-filters',
  imports: [
    CommonModule,
    FormInput,
    FormDateInput,
    FormSelectInput,
    FormCheckInput
  ],
  templateUrl: './filters.html',
  styleUrl: './filters.css',
})
export class Filters {
  @Output() filtersChanged = new EventEmitter<ToDoTaskQuery>();
  
  isExpanded: boolean = false;

  toggle(): void {
    this.isExpanded = !this.isExpanded;
  }

  fb = inject(FormBuilder);
  form = this.fb.group({
    search: [''],
    sortBy: [0],
    sortByDesc: [false],

    availableAfterUtc: [null],
    dueBeforeUtc: [null],

    isCompleted: [null],
    isOverdue: [null],
  });

  clearFilters(): void {
    this.form.reset({
      search: '',
      sortBy: 0,
      sortByDesc: false,

      availableAfterUtc: null,
      dueBeforeUtc: null,

      isCompleted: null,
      isOverdue: null,
    });
    this.applyFilters();
  }

  applyFilters(): void {
    const values = this.form.getRawValue();

    const filters: ToDoTaskQuery = {
      search: values.search || null,
      completed: values.isCompleted ?? null,
      availableAfter: values.availableAfterUtc ?? null,
      dueBefore: values.dueBeforeUtc ?? null,

      sortBy: Number(values.sortBy) as ToDoTaskSortBy,
      sortDescending: values.sortByDesc ?? false,

      overDue: values.isOverdue ?? null,

      page: 1,
      pageSize: 10,
    };

    this.filtersChanged.emit(filters);
  }

  get hasActiveFilters(): boolean {
    const values = this.form.getRawValue();

    return !!(
      values.search ||
      values.sortBy !== 0 ||
      values.sortByDesc ||
      values.availableAfterUtc ||
      values.dueBeforeUtc ||
      values.isCompleted ||
      values.isOverdue
    );
  }

}
