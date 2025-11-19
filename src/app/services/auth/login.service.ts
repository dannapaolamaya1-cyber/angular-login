import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginRequest } from './loginRequest';
import { Observable, throwError, catchError, BehaviorSubject, map, tap } from 'rxjs';
import { User } from './user';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  currentUserLoginOn: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  // Usamos User pero incluimos password localmente en data.json; en currentUserData guardamos sin password
  currentUserData: BehaviorSubject<User> = new BehaviorSubject<User>({id:0, email:''});

  constructor(private http: HttpClient) { }

  login(credentials: LoginRequest): Observable<User> {
    // cargamos archivo assets/data.json que contiene el usuario "real" para la demo
    return this.http.get<any>('./assets/data.json').pipe(
      map( (data: any) => {
        // validación simple: comparar email y password
        if (credentials.email === data.email && credentials.password === data.password) {
          const user: User = {
            id: Number(data.id) || 0,
            name: data.name,
            lastName: data.lastName,
            email: data.email,
            message: data.message
          };
          return user;
        } else {
          // credenciales incorrectas
          throw new Error('Usuario y/o contraseña incorrectos. Intente nuevamente.');
        }
      }),
      tap( (userData: User) => {
        // si llegamos aquí, autenticación ok
        this.currentUserData.next(userData);
        this.currentUserLoginOn.next(true);
      }),
      catchError(this.handleError)
    );
  }

  logout(): void {
    // limpia estado
    this.currentUserData.next({id:0, email:''});
    this.currentUserLoginOn.next(false);
  }

  private handleError(error: HttpErrorResponse | any) {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        console.error('Se ha producido un error de red: ', error.error);
      } else {
        console.error('Backend retornó el código de estado ', error.status, error.error);
      }
      return throwError(() => new Error('Error en el servidor de autenticación. Intente más tarde.'));
    } else {
      // error lanzado por validación de credenciales (Error)
      return throwError(() => error);
    }
  }

  get userData(): Observable<User> {
    return this.currentUserData.asObservable();
  }

  get userLoginOn(): Observable<boolean> {
    return this.currentUserLoginOn.asObservable();
  }
}

