import { TestBed } from '@angular/core/testing';

import { SelectedTask } from './selected-task';

describe('SelectedTask', () => {
  let service: SelectedTask;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SelectedTask);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
