import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../user.service'; // adjust path if needed

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {

  step: number = 1; // 1 = login, 2 = forgot email, 3 = OTP, 4 = new password

  loginData: any = {
    email: '',
    password: ''
  };

  forgotData: any = {
    email: '',
    otp: '',
    newPassword: ''
  };

  constructor(private router: Router, private userService: UserService) {}

  login() {
    this.userService.login(this.loginData).subscribe({
      next: (res: any) => {
        alert('Login successful!');
        // this.router.navigate(['/profile']);
        this.router.navigate(['/profile']);

      },
      error: (err) => alert('Login failed. Check credentials.')
    });
  }

  sendOtp() {
    this.userService.sendOtp(this.forgotData.email).subscribe({
      next: () => {
        alert('OTP sent!');
        this.step = 3;
      },
      error: () => alert('Error sending OTP.')
    });
  }

  verifyOtp() {
    this.userService.verifyOtp(this.forgotData.email, this.forgotData.otp).subscribe({
      next: () => {
        alert('OTP verified!');
        this.step = 4;
      },
      error: () => alert('OTP incorrect.')
    });
  }

  setNewPassword() {
    this.userService.setNewPassword(this.forgotData.email, this.forgotData.newPassword).subscribe({
      next: () => {
        alert('Password updated!');
        this.router.navigate(['/login-page']);
      },
      error: () => alert('Error updating password.')
    });
  }

  signupRedirect() {
    this.router.navigate(['/signup']);
  }

  goBackLogin() { this.step = 1; }
  goBackOtpEmail() { this.step = 2; }
  goBackOtp() { this.step = 3; }

  forgotPassword() { this.step = 2; }
}


