import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, finalize, Observable, throwError } from 'rxjs';
import { Injectable } from '@angular/core';
import { SweetAlert } from '../../shared/services/sweet-alert';
import { Loading } from '../state/loading';


@Injectable({
  providedIn: 'root',
})
export class BaseApi {
  protected http = inject(HttpClient);

  protected baseUrl = 'https://localhost:7153/api';

  constructor(
    private swal: SweetAlert,
    private loading: Loading
  ) {

  }

  private withLoading<T>(obs$: Observable<T>): Observable<T> {
    this.loading.show();

    return obs$.pipe(
      catchError((error) => {
        this.loading.hide();
        return throwError(() => error);
      }),
      finalize(() => this.loading.hide())
    );
  }

  protected get<T>(
    endpoint: string,
    params?: Record<string, any>,
    headers?: HttpHeaders,
    showError: boolean = true
  ): Observable<T> {
    return this.withLoading(
      this.http
      .get<T>(`${this.baseUrl}/${endpoint}`, {
        params: this.buildParams(params),
        headers,
        withCredentials: true,
      })
      .pipe(
        catchError((error) => {
          if (showError) {
            return this.handleError(error);
          }

          return throwError(() => error);
        })
      )
    );
  }

  protected post<T>(
    endpoint: string,
    body: any,
    headers?: HttpHeaders
  ): Observable<T> {
    return this.withLoading(this.http.post<T>(`${this.baseUrl}/${endpoint}`, body, {
      headers,
      withCredentials: true,
    })
      .pipe(catchError((error) => this.handleError(error))));
  }

  protected put<T>(
    endpoint: string,
    body: any,
    headers?: HttpHeaders
  ): Observable<T> {
    return this.withLoading(this.http.put<T>(`${this.baseUrl}/${endpoint}`, body, {
      headers,
      withCredentials: true,
    })
      .pipe(catchError((error) => this.handleError(error))));
  }

  protected patch<T>(
    endpoint: string,
    body: any,
    headers?: HttpHeaders
  ): Observable<T> {
    return this.withLoading(this.http.patch<T>(`${this.baseUrl}/${endpoint}`, body, {
      headers,
      withCredentials: true,
    })
      .pipe(catchError((error) => this.handleError(error))));
  }

  protected delete<T>(
    endpoint: string,
    headers?: HttpHeaders
  ): Observable<T> {
    return this.withLoading(this.http.delete<T>(`${this.baseUrl}/${endpoint}`, {
      headers,
      withCredentials: true,
    }))
      .pipe(catchError((error) => this.handleError(error)));
  }

  private handleError(error: HttpErrorResponse) {
    let message = 'Something went wrong';

    switch (error.status) {

      case 0:
        message = 'Unable to connect to server';
        break;

      case 400:
        message = message || 'Bad request';
        break;

      case 401:
        message = 'Unauthorized access';
        break;

      case 403:
        message = 'Access denied';
        break;

      case 404:
        message = 'Resource not found';
        break;

      case 500:
        message = 'Internal server error';
        break;
    }

    if (error.error) {
      if (typeof error.error === 'string') {
        message = error.error;
      }

      else if (error.error.message) {
        message = error.error.message;
      }

      else if (error.error.title) {
        message = error.error.title;
      }
    }
    this.swal.error(message);

    return throwError(() => error);
  }

  private buildParams(params?: Record<string, any>): HttpParams {
    let httpParams = new HttpParams();

    if (!params) {
      return httpParams;
    }

    Object.keys(params).forEach((key) => {
      const value = params[key];

      if (value !== null && value !== undefined) {
        httpParams = httpParams.set(key, value);
      }
    });

    return httpParams;
  }
}
