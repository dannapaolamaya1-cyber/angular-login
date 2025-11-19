import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { LoginService } from 'src/app/services/auth/login.service';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit, OnDestroy {
  userLoginOn: boolean = false;
  private sub?: Subscription;

  constructor(private loginService: LoginService, private router: Router) { }

  ngOnInit(): void {
    this.sub = this.loginService.currentUserLoginOn.subscribe({
      next: (userLoginOn) => {
        this.userLoginOn = userLoginOn;
      }
    });
  }

  logout(): void {
    this.loginService.logout();
    // redirigir al módulo de login
    this.router.navigateByUrl('/iniciar-sesion');
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
