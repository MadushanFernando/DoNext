import { Component, computed, effect } from '@angular/core';
import { SelectedTask } from '../../core/state/selected-task';
import { CommonModule } from '@angular/common';
import { ToDoTaskQuery, ToDoTaskResponse, ToDoTaskSortBy } from '../../core/models/to-do-task';
import { PagedResult } from '../../core/models/paged-result';
import { ToDoTask } from '../../core/services/to-do-task/to-do-task';
import { Pagination } from "../../shared/ui/pagination/pagination";
import { TaskCard } from "../../shared/ui/task-card/task-card";
import { TaskDetails } from "./components/task-details/task-details";
import { CreateTask } from '../../core/state/create-task';
import { Filters } from "./components/filters/filters";

@Component({
  selector: 'app-home',
  imports: [CommonModule, Pagination, TaskCard, TaskDetails, Filters],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  tasks: ToDoTaskResponse[] = [];

  totalPages = 1;

  filters: ToDoTaskQuery = {
    search: null,
    completed: null,
    availableAfter: null,
    dueBefore: null,
    sortBy: ToDoTaskSortBy.CreatedDate,
    sortDescending: false,
    overDue: null,
    page: 1,
    pageSize: 10,
  };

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
    this.todoTaskService.getList(this.filters)
      .subscribe((res: PagedResult<ToDoTaskResponse>) => {
        this.tasks = res.items;
        this.totalPages = Math.ceil(res.totalCount / this.filters.pageSize);
      });
  }

  selectTask(task: ToDoTaskResponse): void {
    this.selectedTask.clear();
    this.selectedTask.select(task);
  }

  private onRightPanelChange(isOpen: boolean): void {
    this.loadTasks();
  }

  onFiltersChanged(query: ToDoTaskQuery): void {
    this.filters = {
      ...this.filters,
      ...query,
      page: 1
    };

    this.loadTasks();
  }

  onPageChange(page: number): void {
    this.filters = {
      ...this.filters,
      page
    };

    this.loadTasks();
  }
}
