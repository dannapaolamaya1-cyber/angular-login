import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { LoginService } from 'src/app/services/auth/login.service';
import { User } from 'src/app/services/auth/user';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  userLoginOn:boolean = false;
  userData?:User;

  private subLoginOn?: Subscription;
  private subUserData?: Subscription;

  constructor(private loginService:LoginService) { }

  ngOnInit(): void {
    this.subLoginOn = this.loginService.currentUserLoginOn.subscribe({
      next:(userLoginOn) => {
        this.userLoginOn = userLoginOn;
      }
    });

    this.subUserData = this.loginService.currentUserData.subscribe({
      next:(userData) => {
        this.userData = userData;
      }
    });
  }

  ngOnDestroy(): void {
    this.subLoginOn?.unsubscribe();
    this.subUserData?.unsubscribe();
  }
}

