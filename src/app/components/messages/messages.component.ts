import { Component, OnInit, HostListener } from '@angular/core';
import { MessagesService } from '../../messages.service';
import { Router } from '@angular/router';

interface Message {
  id: number;
  sender: string;  // "admin" or "user"
  content: string;
  time: Date;
}

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.css']
})
export class MessagesComponent implements OnInit {

  menuOpen: boolean = false;

  messages: Message[] = [];
  newMessage: string = '';

  constructor(
    private messagesService: MessagesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMessages();

    // Poll every 5 seconds (temporary real-time)
    setInterval(() => this.loadMessages(), 5000);
  }

  // Fetch messages from backend
  loadMessages() {
    this.messagesService.getMessages().subscribe((data: Message[]) => {
      this.messages = data;

      // Auto-scroll to bottom
      setTimeout(() => {
        const chatBox = document.querySelector('.chat-messages');
        if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
      }, 50);
    });
  }

  // Send user message
  sendMessage() {
    if (!this.newMessage.trim()) return;

    const msg = {
      sender: 'user',
      content: this.newMessage,
      time: new Date()
    };

    this.messagesService.sendMessage(msg).subscribe(() => {
      this.newMessage = '';
      this.loadMessages();
    });
  }

  // Toggle menu
  toggleMenu(event: Event) {
    event.stopPropagation();
    this.menuOpen = !this.menuOpen;
  }

  // Go to profile
  goToProfile() {
    this.router.navigate(['/profile']);
    this.menuOpen = false;
  }

  // Close menu when clicking outside
  @HostListener('document:click')
  closeDropdown() {
    this.menuOpen = false;
  }
}
