import { Injectable } from '@angular/core';
import { BaseApi } from '../base-api';
import { CreateToDoTaskRequest, ToDoTaskQuery, ToDoTaskResponse, UpdateToDoTaskRequest } from '../../models/to-do-task';
import { Observable } from 'rxjs';
import { PagedResult } from '../../models/paged-result';

@Injectable({
  providedIn: 'root',
})
export class ToDoTask extends BaseApi {
  private endpoint = 'ToDoTasks';

  create(
    request: CreateToDoTaskRequest
  ): Observable<string> {
    return this.post<string>(this.endpoint, request);
  }

  getById(
    id: string
  ): Observable<ToDoTaskResponse> {
    return this.get<ToDoTaskResponse>(
      `${this.endpoint}/${id}`
    );
  }

  update(
    id: string,
    request: UpdateToDoTaskRequest
  ): Observable<ToDoTaskResponse> {
    return this.put<ToDoTaskResponse>(
      `${this.endpoint}/${id}`,
      request
    );
  }

  markAsCompleted(
    id: string
  ): Observable<ToDoTaskResponse> {
    return this.patch<ToDoTaskResponse>(
      `${this.endpoint}/${id}/complete`,
      {}
    );
  }

  deleteTask(
    id: string
  ): Observable<void> {
    return this.delete<void>(
      `${this.endpoint}/${id}`
    );
  }

  getList(
    query?: Partial<ToDoTaskQuery>
  ): Observable<PagedResult<ToDoTaskResponse>> {
    return this.get<PagedResult<ToDoTaskResponse>>(
      this.endpoint,
      query
    );
  }
}
