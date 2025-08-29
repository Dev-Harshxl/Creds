import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './Auth/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],  
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  accessToken: string | null = null;
  refreshToken: string | null = null;

  constructor(public authService: AuthService) { }

  login() {
    this.authService.login('Harshal', '1234').subscribe(response => {
      this.accessToken = response.accessToken;
      this.refreshToken = response.refreshToken;
    });
  }

  doRefresh() {
    this.authService.refreshToken().subscribe(response => {
      this.accessToken = response.accessToken;
      this.refreshToken = response.refreshToken;
    });
  }
}
