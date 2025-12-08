import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { SignupService } from '../../signup.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  step: number = 1;

  signup: any = {
    email: '',
    phone: '',
    otpEmail: '',
    otpPhone: '',
    name: '',
    username: '',
    password: ''
  };

  constructor(private signupService: SignupService, private router: Router) { }

  // Step 1: Send OTP
  sendSignupOtp() {
    this.signupService.sendOtp(this.signup.email, this.signup.phone).subscribe({
      next: () => {
        alert('OTP sent to your email and phone!');
        this.step = 2;
      },
      error: (err) => {
        console.error(err);
        alert('Error sending OTP. Try again.');
      }
    });
  }

  // Step 2: Verify OTP
  verifySignupOtp() {
    this.signupService.verifyOtp(this.signup.email || '', this.signup.phone || '', this.signup.otpEmail || '', this.signup.otpPhone || '').subscribe({
      next: (res: any) => {
        if (res.IsSuccess) {
          alert('OTP verified successfully!');
          this.step = 3;
        } else {
          alert('OTP mismatch! Please check and try again.');
        }
      },
      error: (err) => {
        console.error(err);
        alert('Error verifying OTP. Try again.');
      }
    });
  }

  // Step 3: Complete registration
  completeSignup() {
    this.signupService.register({
      email: this.signup.email,
      phone: this.signup.phone,
      name: this.signup.name,
      username: this.signup.username,
      password: this.signup.password
    }).subscribe({
      next: () => {
        alert('Account created successfully!');
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        console.error(err);
        alert('Error creating account. Try again.');
      }
    });
  }

  goBack() { this.step = 2; }
  goBack2() { this.step = 1; }
  goBack5() { this.router.navigate(['/login-page']); }
}
