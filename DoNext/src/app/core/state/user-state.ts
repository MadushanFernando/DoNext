import { computed, inject, Injectable, signal } from '@angular/core';
import { User } from '../services/user/user';
import { SelectedTask } from './selected-task';

@Injectable({
  providedIn: 'root',
})
export class UserState {
  private readonly _isLoggedIn = signal(false);

  readonly isLoggedIn = this._isLoggedIn.asReadonly();

  readonly hasSession = computed(() => this._isLoggedIn());

  userService = inject(User);
  selectedTask = inject(SelectedTask);

  login(): void {
    this._isLoggedIn.set(true);
  }

  logout(): void {
    this.selectedTask.clear();
    this._isLoggedIn.set(false);
  }

  checkSession(): void {
    this.userService.me().subscribe({
      next: () => {
        this._isLoggedIn.set(true);
      },
      error: () => {
        this._isLoggedIn.set(false);
      },
    });
  }
}
