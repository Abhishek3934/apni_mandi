import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Message {
  id: number;
  sender: string;
  content: string;
  time: Date;
}

@Injectable({
  providedIn: 'root'
})
export class MessagesService {

  private apiBase = 'https://localhost:7237/api/messages'; // Your backend API URL

  constructor(private http: HttpClient) { }

  // Get all messages
  getMessages(): Observable<Message[]> {
    return this.http.get<Message[]>(`${this.apiBase}`);
  }

  // Send a new message
  sendMessage(message: Partial<Message>): Observable<any> {
    return this.http.post(`${this.apiBase}`, message);
  }
}
