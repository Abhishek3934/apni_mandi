import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  private apiBase = 'https://localhost:7237/api/Auth'; // Replace with your backend URL

  constructor(private http: HttpClient) { }

  // Fetch the user profile
  getProfile(): Observable<any> {
    return this.http.get(`${this.apiBase}/profile`);
  }

  // Save or update profile (with file uploads)
  saveProfile(profile: any, kycDocs?: File, bankProof?: File): Observable<any> {
    const formData = new FormData();
    formData.append('profile', JSON.stringify(profile));

    if (kycDocs) {
      formData.append('kycDocs', kycDocs);
    }

    if (bankProof) {
      formData.append('bankProof', bankProof);
    }

    return this.http.post(`${this.apiBase}/profile`, formData);
  }

  // Delete profile
  deleteProfile(userId: string): Observable<any> {
    return this.http.delete(`${this.apiBase}/profile`);
  }
}
