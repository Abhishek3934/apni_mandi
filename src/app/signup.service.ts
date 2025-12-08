import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class SignupService {

  private apiBase = 'https://localhost:7237/api/Auth'; // replace with your backend URL

  constructor(private http: HttpClient) { }

  // Step 1: Send OTP to email & phone
  sendOtp(email: string, phone: string): Observable<any> {
    const payload = { email, phone };
    return this.http.post(`${this.apiBase}/send-otp`, payload);
  }

  // Step 2: Verify OTP
  // verifyOtp(email: string, phone: string, otpEmail: string, otpPhone: string): Observable<any> {
  //   const payload = { email, phone, otpEmail, otpPhone };
  //   console.log("Payload : ", payload)
  //   return this.http.post(`${this.apiBase}/verify-otp`, payload);
  // }


  verifyOtp(email: string, phone: string, otpEmail: string, otpPhone: string): Observable<any> {
    const payload = { email, phone, otpEmail, otpPhone };
    console.log("Payload:", payload);

    return this.http.post(`${this.apiBase}/verify-otp`, payload).pipe(
      tap(response => {
        console.log("Backend Response:", response);
      })
    );
  }

  // Step 3: Complete registration
  register(data: { email: string, phone: string, name: string, username: string, password: string }): Observable<any> {
    return this.http.post(`${this.apiBase}/register`, data);
  }
}
