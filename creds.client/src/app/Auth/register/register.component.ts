import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  username = '';
  password = '';
  message = '';

  constructor(private authService: AuthService) { }

  onSubmit() {
    this.authService.register(this.username, this.password).subscribe({
      next: () => this.message = "Registered successfully!",
      error: err => this.message = err.error
    });
  }
}
