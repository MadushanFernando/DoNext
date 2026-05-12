import { CommonModule } from '@angular/common';
import { Component, computed, Input, signal } from '@angular/core';
import { ToDoTaskResponse } from '../../../core/models/to-do-task';

type TaskStatus = 'overdue' | 'completed' | 'todo';

@Component({
  selector: 'app-task-card',
  imports: [CommonModule],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css',
})
export class TaskCard {
  @Input({ required: true })
  task!: ToDoTaskResponse;

  get status(): TaskStatus {
    if (this.task.isCompleted) {
      return 'completed';
    }

    if (
      this.task.deadlineUtc &&
      new Date(this.task.deadlineUtc) < new Date()
    ) {
      return 'overdue';
    }

    return 'todo';
  }

  get statusLabel(): string {
    switch (this.status) {
      case 'completed':
        return 'Completed';

      case 'overdue':
        return 'Overdue';

      default:
        return 'To Do';
    }
  }

  get statusClasses(): string {
    switch (this.status) {
      case 'completed':
        return 'bg-green-100 text-green-700';

      case 'overdue':
        return 'bg-red-100 text-red-700';

      default:
        return 'bg-blue-100 text-blue-700';
    }
  }

  formatDate(date?: Date | string | null): string {
    if (!date) {
      return '-';
    }

    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(date));
  }
}
