import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-support',
  templateUrl: './support.component.html',
  styleUrls: ['./support.component.css']
})
export class SupportComponent implements OnInit {

  menuOpen: boolean = false; // For profile dropdown

  // Sample FAQ data
  faqs: { question: string; answer: string; open: boolean }[] = [
    { question: 'How to create a product?', answer: 'Go to Products section and click on Add Product button.', open: false },
    { question: 'How to check orders?', answer: 'Go to Orders section to view all incoming orders.', open: false },
    { question: 'How to update profile?', answer: 'Click on Profile icon on top-right and select Profile.', open: false },
    { question: 'How to contact support?', answer: 'Use the form in the Support / Help section to send your query.', open: false }
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  // Toggle FAQ open/close
  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }

  // Toggle profile dropdown menu
  toggleMenu(event: Event) {
    event.stopPropagation(); // Prevent event bubbling
    this.menuOpen = !this.menuOpen;
  }

  // Navigate to Profile page
  goToProfile() {
    this.router.navigate(['/profile']);
    this.menuOpen = false; // Close dropdown after navigation
  }

  // Close dropdown if clicked outside
  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    this.menuOpen = false;
  }
}
