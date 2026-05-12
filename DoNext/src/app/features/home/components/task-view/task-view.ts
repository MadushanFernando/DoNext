import { Component, inject } from '@angular/core';
import { SelectedTask } from '../../../../core/state/selected-task';
import { CommonModule } from '@angular/common';
import { ToDoTask } from '../../../../core/services/to-do-task/to-do-task';
import { SweetAlert } from '../../../../shared/services/sweet-alert';

@Component({
  selector: 'app-task-view',
  imports: [CommonModule],
  templateUrl: './task-view.html',
  styleUrl: './task-view.css',
})
export class TaskView {

  selectedTask = inject(SelectedTask);
  toDoTaskService = inject(ToDoTask);
  swal = inject(SweetAlert);

  task = this.selectedTask.selectedTask;

  async complete() {
    const confirmed = await this.swal.confirm(
      'Are you sure you want to mark this task as complete?',
      'Complete'
    );

    if (!confirmed) return;
    this.toDoTaskService.markAsCompleted(this.task()!.id).subscribe({
      next: () => {
        this.swal.success('Task marked as complete successfully');
        this.selectedTask.clear();
      }
    });
  }

  async delete() {
    const confirmed = await this.swal.confirm(
      'Are you sure you want to delete this task?',
      'Delete'
    );

    if (!confirmed) return;
    this.toDoTaskService.deleteTask(this.task()!.id).subscribe({
      next: () => {
        this.swal.success('Task deleted successfully');
        this.selectedTask.clear();
      }
    });
  }
}
