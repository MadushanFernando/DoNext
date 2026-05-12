import { Injectable } from '@angular/core';
import { BaseApi } from '../base-api';
import { Observable } from 'rxjs';
import { CreateUserRequest, LoginRequest, UserResponse } from '../../models/user';

@Injectable({
  providedIn: 'root',
})
export class User extends BaseApi {
  private endpoint = 'Users';

  register(
    request: CreateUserRequest
  ): Observable<UserResponse> {
    return this.post<UserResponse>(
      `${this.endpoint}/register`,
      request
    );
  }

  login(
    request: LoginRequest
  ): Observable<UserResponse> {
    return this.post<UserResponse>(
      `${this.endpoint}/login`,
      request
    );
  }

  logout(): Observable<string> {
    return this.post<string>(
      `${this.endpoint}/logout`,
      {}
    );
  }

  me(): Observable<UserResponse> {
    return this.get<UserResponse>(
      `${this.endpoint}/me`, undefined, undefined, false
    );
  }
}
