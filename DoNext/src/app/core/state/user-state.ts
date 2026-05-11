import { computed, Injectable, signal } from '@angular/core';
import { User } from '../services/user/user';

@Injectable({
  providedIn: 'root',
})
export class UserState {
  private readonly _isLoggedIn = signal(false);

  readonly isLoggedIn = this._isLoggedIn.asReadonly();

  readonly hasSession = computed(() => this._isLoggedIn());

  constructor(
    private userService: User) {}

  login(): void {
    this._isLoggedIn.set(true);
  }

  logout(): void {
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
