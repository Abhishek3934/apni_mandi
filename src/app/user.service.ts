import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiBase = 'https://localhost:7237/api/Auth'; // Replace with your backend base URL

  constructor(private http: HttpClient) { }

  // Login user
  login(payload: any): Observable<any> {
    return this.http.post(`${this.apiBase}/login`, payload);
  }

  // Forgot password - send OTP
  sendOtp(email: string): Observable<any> {
    return this.http.post(`${this.apiBase}/forgot-password/send-otp`, { email });
  }

  // Verify OTP
  verifyOtp(email: string, otp: string): Observable<any> {
    return this.http.post(`${this.apiBase}/forgot-password/verify-otp`, { email, otp });
  }

  // Set new password
  setNewPassword(email: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.apiBase}/forgot-password/set-password`, { email, newPassword });
  }

  // Fetch user profile
  getProfile(email: string): Observable<any> {
    return this.http.get(`${this.apiBase}/users/profile/${email}`);
  }

  // Signup new user
  signup(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiBase}/signup`, formData);
  }

  // Add product
  addProduct(formData: FormData): Observable<any> {
    return this.http.post(`${this.apiBase}/products`, formData);
  }
}
