import { computed, Injectable, signal } from '@angular/core';
import { ToDoTaskResponse } from '../models/to-do-task';

@Injectable({
  providedIn: 'root',
})
export class SelectedTask {
  private readonly _selectedTask =
    signal<ToDoTaskResponse | null>(null);

  readonly selectedTask =
    this._selectedTask.asReadonly();

  readonly hasSelectedTask = computed(
    () => this.selectedTask() !== null
  );

  select(task: ToDoTaskResponse): void {
    this._selectedTask.set(task);
  }

  clear(): void {
    this._selectedTask.set(null);
  }
}
