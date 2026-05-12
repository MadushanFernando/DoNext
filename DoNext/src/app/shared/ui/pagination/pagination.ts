import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})
export class Pagination {
  @Input() page: number = 1;
  @Input() totalPages: number = 1;

  @Output() pageChange = new EventEmitter<number>();


  goTo(event: any) {
    const page = +((event.target as HTMLSelectElement).value);
    if (page < 1 || page > this.totalPages || page === this.page) return;
    this.pageChange.emit(page);
  }

  get pages(): number[] {
    const max = 5;
    const start = Math.max(1, this.page - 2);
    const end = Math.min(this.totalPages, start + max - 1);

    return Array.from(
      { length: end - start + 1 },
      (_, i) => start + i
    );
  }

}
