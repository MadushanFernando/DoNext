import { computed, Injectable, signal } from '@angular/core';
import { SelectedTask } from './selected-task';

@Injectable({
  providedIn: 'root',
})
export class CreateTask {

  private readonly _isCreateMode = signal(false);

  readonly isCreateMode = this._isCreateMode.asReadonly();

  readonly hasCreateMode = computed(() => this._isCreateMode());

  constructor(private selectedTask: SelectedTask) {}

  enable(): void {
    this.selectedTask.clear();
    this._isCreateMode.set(true);
  }

  disable(): void {
    this._isCreateMode.set(false);
  }

  toggle(): void {
    if (this._isCreateMode()) {
      this.disable();
    } else {
      this.enable();
    }
  }
}