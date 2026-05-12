import { CommonModule } from '@angular/common';
import { Component, computed, effect } from '@angular/core';
import { TaskForm } from '../task-form/task-form';
import { TaskView } from '../task-view/task-view';
import { SelectedTask } from '../../../../core/state/selected-task';
import { CreateTask } from '../../../../core/state/create-task';
import { ToDoTask } from '../../../../core/services/to-do-task/to-do-task';
import { ToDoTaskResponse } from '../../../../core/models/to-do-task';

@Component({
  selector: 'app-task-details',
  imports: [
    CommonModule,
    TaskView,
    TaskForm
  ],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails {
  constructor(
    public selectedTask: SelectedTask,
    public createTask: CreateTask
  ) {
    effect(() => {
      this.onRightPanelChange(this.selectedTask.selectedTask());
    });
  }

  hasRightPanel = computed(() =>
    this.selectedTask.hasSelectedTask() || this.createTask.isCreateMode()
  );

  edit: boolean = false;

  close() {
    this.edit = false;
    this.selectedTask.clear();
    this.createTask.disable();
  }

  enableEdit() {
    this.edit = true;
  }

  cancelEdit() {
    this.edit = false;
  }

  onRightPanelChange(task: ToDoTaskResponse | null): void {
    this.edit = false;
  }
}
