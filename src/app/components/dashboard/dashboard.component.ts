import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileService } from '../../profile.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  profile: any = {};
  menuOpen = false;

  constructor(
    private router: Router,
    private profileService: ProfileService
  ) {}

  ngOnInit() {

    // load profile data
    this.profileService.getProfile().subscribe((data) => {
      this.profile = data;
    });

    // close dropdown when clicking outside
    document.addEventListener("click", () => {
      this.menuOpen = false;
    });
  }

  toggleMenu(event: MouseEvent) {
    event.stopPropagation();   // prevent closing when clicked inside
    this.menuOpen = !this.menuOpen;
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }

}
