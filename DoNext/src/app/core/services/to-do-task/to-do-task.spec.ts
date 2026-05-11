import { TestBed } from '@angular/core/testing';

import { ToDoTask } from './to-do-task';

describe('ToDoTask', () => {
  let service: ToDoTask;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ToDoTask);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
