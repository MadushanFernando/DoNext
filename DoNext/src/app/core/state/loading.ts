import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Loading {
  private readonly _loading = signal<boolean>(false);

  readonly loading = this._loading.asReadonly();

  readonly isLoading = computed(() => this.loading());

  show(): void {
    this._loading.set(true);
  }

  hide(): void {
    this._loading.set(false);
  }
}
