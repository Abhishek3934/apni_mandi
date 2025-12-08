import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent {

  // ---------------- MENU DROPDOWN ----------------
  menuOpen: boolean = false;

  toggleMenu(event: Event) {
    event.stopPropagation();
    this.menuOpen = !this.menuOpen;
  }

  constructor(private router: Router) {
    // Close menu when clicking outside
    document.addEventListener("click", () => {
      this.menuOpen = false;
    });
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }


  // =============== SETTINGS DATA ===============
  settings = {
    oldPassword: '',
    newPassword: '',
    shopOffDuration: '',
    invoiceFormat: 'basic',
    terms: '',
    emailAlerts: false,
    smsAlerts: false,
    theme: 'light'
  };



  // =============== 1) CHANGE PASSWORD ===============
  changePassword() {
    console.log("Old Password:", this.settings.oldPassword);
    console.log("New Password:", this.settings.newPassword);
    alert("Password Updated Successfully!");
  }


  // =============== 2) KEEP SHOP OFF ===============
  applyShopOff() {
    console.log("Shop Off Applied For:", this.settings.shopOffDuration);
    alert("Shop Off Applied!");
  }


  // =============== 3) INVOICE FORMAT ===============
  // Saved automatically by ngModel (no function needed)


  // =============== 4) SAVE TERMS & CONDITIONS ===============
  saveTerms() {
    console.log("Updated Terms & Conditions:", this.settings.terms);
    alert("Terms Updated Successfully!");
  }


  // =============== 5) NOTIFICATION SETTINGS ===============
  toggleNotifications() {
    console.log("Email Alerts:", this.settings.emailAlerts);
    console.log("SMS Alerts:", this.settings.smsAlerts);
  }


  // =============== 6) APPLY THEME ===============
  applyTheme() {
    document.body.setAttribute("data-theme", this.settings.theme);
    alert("Theme changed to " + this.settings.theme);
  }

}
