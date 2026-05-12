import { Component, computed, effect } from '@angular/core';
import { SelectedTask } from '../../core/state/selected-task';
import { CommonModule } from '@angular/common';
import { ToDoTaskResponse } from '../../core/models/to-do-task';
import { PagedResult } from '../../core/models/paged-result';
import { ToDoTask } from '../../core/services/to-do-task/to-do-task';
import { Pagination } from "../../shared/ui/pagination/pagination";
import { TaskCard } from "../../shared/ui/task-card/task-card";
import { TaskDetails } from "./components/task-details/task-details";
import { CreateTask } from '../../core/state/create-task';

@Component({
  selector: 'app-home',
  imports: [CommonModule, Pagination, TaskCard, TaskDetails],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  tasks: ToDoTaskResponse[] = [];

  page = 1;
  pageSize = 20;
  totalPages = 1;

  constructor(
    public selectedTask: SelectedTask,
    public createTask: CreateTask,
    private todoTaskService: ToDoTask
  ) {
    effect(() => {
      this.onRightPanelChange(this.hasRightPanel());
    });
  }

  ngOnInit(): void {
    this.loadTasks();
  }

 

  hasRightPanel = computed(() =>
    this.selectedTask.hasSelectedTask() || this.createTask.isCreateMode()
  );

  loadTasks(): void {
    this.todoTaskService.getList({
      page: this.page,
      pageSize: this.pageSize
    }).subscribe((res: PagedResult<ToDoTaskResponse>) => {
      this.tasks = res.items;
      this.totalPages = Math.ceil(res.totalCount / this.pageSize);
    });
  }

  onPageChange(page: number): void {
    this.page = page;
    this.loadTasks();
  }

  selectTask(task: ToDoTaskResponse): void {
    this.selectedTask.clear();
    this.selectedTask.select(task);
  }

  private onRightPanelChange(isOpen: boolean): void {
    this.loadTasks();
  }
}
