import { Component, inject, Input } from '@angular/core';
import { SelectedTask } from '../../../../core/state/selected-task';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateToDoTaskRequest, UpdateToDoTaskRequest } from '../../../../core/models/to-do-task';
import { FormInput } from '../../../../shared/ui/form-input/form-input';
import { FormDateInput } from '../../../../shared/ui/form-date-input/form-date-input';
import { FormTextareaInput } from '../../../../shared/ui/form-textarea-input/form-textarea-input';
import { ToDoTask } from '../../../../core/services/to-do-task/to-do-task';
import { SweetAlert } from '../../../../shared/services/sweet-alert';
import { CreateTask } from '../../../../core/state/create-task';

@Component({
  selector: 'app-task-form',
  imports: [CommonModule, ReactiveFormsModule, FormInput, FormDateInput, FormTextareaInput],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {

  private fb = inject(FormBuilder);
  selectedTask = inject(SelectedTask);
  createTask = inject(CreateTask);
  todoTaskService = inject(ToDoTask);
  swal = inject(SweetAlert);
  @Input() editTask: boolean = false;

  form!: FormGroup;

  ngOnInit(): void {
    this.initForm();

    if (this.editTask && this.selectedTask.selectedTask()) {
      console.log('Patching form with selected task:', this.selectedTask.selectedTask());
      this.form.patchValue({
        name: this.selectedTask.selectedTask()!.name,
        description: this.selectedTask.selectedTask()!.description,
        availableFromUtc: this.toDateInputValue(this.selectedTask.selectedTask()!.availableFromUtc),
        deadlineUtc: this.toDateInputValue(this.selectedTask.selectedTask()!.deadlineUtc),
      });
    }
  }

  private toDateInputValue(date: string | Date | null | undefined): string | null {
    if (!date) return null;

    const d = new Date(date);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  private initForm(): void {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.maxLength(500)]],
      availableFromUtc: [null],
      deadlineUtc: [null],
    });
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.editTask) {
      const confirmed = await this.swal.confirm(
        'Are you sure you want to update this task?',
        'Save'
      );
      if (!confirmed) return;
      const payload: UpdateToDoTaskRequest = this.form.value;
      this.todoTaskService.update(this.selectedTask.selectedTask()!.id, payload).subscribe({
        next: () => {
          this.swal.success('Task updated successfully');
          this.selectedTask.clear();
        }
      });
    } else {
      const confirmed = await this.swal.confirm(
        'Are you sure you want to create this task?',
        'Save'
      );
      if (!confirmed) return;
      const payload: CreateToDoTaskRequest = this.form.value;
      this.todoTaskService.create(payload).subscribe({
        next: () => {
          this.swal.success('Task created successfully');
          this.createTask.disable();
        }
      });
    }
  }

  cancel(): void {
    this.selectedTask.clear();
  }
}
