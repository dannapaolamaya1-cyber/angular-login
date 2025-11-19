import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators} from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/auth/login.service';
import { LoginRequest } from 'src/app/services/auth/loginRequest';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginError:string="";

  // valores por defecto pedidos: dannamaya@gmail.com / maya02
  loginForm = this.formBuilder.group({
    email: ['dannamaya@gmail.com', [Validators.required, Validators.email]],
    password: ['maya02', Validators.required],
  });

  constructor(
    private formBuilder:FormBuilder,
    private router:Router,
    private loginService: LoginService
  ) { }

  ngOnInit(): void { }

  get email(){
    return this.loginForm.controls.email;
  }

  get password(){
    return this.loginForm.controls.password;
  }

  login(){
    if(this.loginForm.valid){
      this.loginError="";
      this.loginService.login(this.loginForm.value as LoginRequest).subscribe({
        next: (userData) => {
          console.log('Usuario autenticado:', userData);
        },
        error: (errorData) => {
          console.error(errorData);
          // si viene Error object, obtener mensaje
          this.loginError = errorData?.message ?? errorData?.toString() ?? 'Error al iniciar sesión';
        },
        complete: () => {
          console.info("Login completo");
          this.router.navigateByUrl('/inicio');
          this.loginForm.reset();
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
      alert("Error al ingresar los datos.");
    }
  }
}

