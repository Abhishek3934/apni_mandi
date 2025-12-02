// import { Component, OnInit, OnDestroy } from '@angular/core';

// @Component({
//   selector: 'app-profile',
//   templateUrl: './profile.component.html',
//   styleUrls: ['./profile.component.css']
// })
// export class ProfileComponent implements OnInit, OnDestroy {

//   // ------------------- EDIT MODE -------------------
//   isEditing: boolean = true;   // <-- added

//   profile: any = {
//     shopName: '',
//     ownerName: '',
//     primaryPhone: '',
//     alternatePhone: '',
//     email: '',
//     shopType: '',
//     street: '',
//     city: '',
//     state: '',
//     pincode: '',
//     mapPin: '',
//     serviceRadius: '',
//     gstin: '',
//     pan: '',
//     aadhaarNumber: '',
//     aadhaarPhoto: '',
//     liveImage: '',
//     verificationStatus: 'pending',
//     bankName: '',
//     ifsc: '',
//     accountNumber: '',
//     operatingHours: '',
//     shopDescription: '',
//     categoriesServed: '',
//     socialMedia: ''
//   };

//   kycDocs: any;
//   bankProof: any;

//   verificationStatus: string = 'incomplete';

//   private scrollListener = () => {
//     const nav = document.querySelector('nav');
//     if (nav) {
//       if (window.scrollY > 50) {
//         nav.classList.add('scrolled');
//       } else {
//         nav.classList.remove('scrolled');
//       }
//     }
//   };

//   ngOnInit(): void {
//     window.addEventListener('scroll', this.scrollListener);
//     this.checkVerificationStatus();
//   }

//   ngOnDestroy(): void {
//     window.removeEventListener('scroll', this.scrollListener);
//   }

//   // ---------------- BUTTON HANDLER -----------------
//   enableEdit() {
//     this.isEditing = true;
//   }

//   // ---------- FILE UPLOAD HANDLERS ----------
//   onFileUpload(event: any) {
//     this.kycDocs = event.target.files[0];
//   }

//   onBankProofUpload(event: any) {
//     this.bankProof = event.target.files[0];
//   }

//   onFileSelect(event: any, type: string) {
//     const file = event.target.files[0];
//     this.profile[type] = file;
//     this.checkVerificationStatus();
//   }

//   // ---------- AUTO VERIFICATION LOGIC ----------
//   checkVerificationStatus() {

//     const hasKYC =
//       this.profile.gstin &&
//       this.profile.pan &&
//       this.profile.aadhaarNumber &&
//       this.profile.aadhaarPhoto &&
//       this.profile.liveImage;

//     const hasBank =
//       this.profile.bankName &&
//       this.profile.ifsc &&
//       this.profile.accountNumber;

//     if (hasKYC && hasBank) {
//       this.verificationStatus = 'verified';
//     } else if (hasKYC || hasBank) {
//       this.verificationStatus = 'pending';
//     } else {
//       this.verificationStatus = 'incomplete';
//     }
//   }

//   // ---------- FORM SUBMIT ----------
//   onSubmit() {
//     this.checkVerificationStatus();
//     this.isEditing = false; // <-- added (disable editing after save)

//     // Save locally
//     localStorage.setItem('userProfile', JSON.stringify(this.profile));

//     alert("Profile Saved Successfully!");
//   }

//   // ---------- DELETE PROFILE ----------
//   deleteProfile() {
//     if (confirm("Are you sure you want to delete this profile?")) {
//       console.log("Profile Deleted");
//       alert("Profile Deleted Successfully!");
//     }
//   }

// }


import { Component, OnInit, OnDestroy } from '@angular/core';
import { ProfileService } from '../../profile.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit, OnDestroy {

  isEditing: boolean = true;

  profile: any = {
    shopName: '',
    ownerName: '',
    primaryPhone: '',
    alternatePhone: '',
    email: '',
    shopType: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    mapPin: '',
    serviceRadius: '',
    gstin: '',
    pan: '',
    aadhaarNumber: '',
    aadhaarPhoto: '',
    liveImage: '',
    verificationStatus: 'pending',
    bankName: '',
    ifsc: '',
    accountNumber: '',
    operatingHours: '',
    shopDescription: '',
    categoriesServed: '',
    socialMedia: ''
  };

  kycDocs?: File;
  bankProof?: File;
  verificationStatus: string = 'incomplete';

  private scrollListener = () => {
    const nav = document.querySelector('nav');
    if (nav) {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
  };

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    window.addEventListener('scroll', this.scrollListener);
    this.loadProfile();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.scrollListener);
  }

  loadProfile() {
    this.profileService.getProfile().subscribe({
      next: (data) => {
        if (data) {
          this.profile = data;
          this.checkVerificationStatus();
        }
      },
      error: (err) => console.error('Error fetching profile', err)
    });
  }

  enableEdit() {
    this.isEditing = true;
  }

  onFileUpload(event: any) {
    this.kycDocs = event.target.files[0];
  }

  onBankProofUpload(event: any) {
    this.bankProof = event.target.files[0];
  }

  onFileSelect(event: any, type: string) {
    this.profile[type] = event.target.files[0];
    this.checkVerificationStatus();
  }

  checkVerificationStatus() {
    const hasKYC =
      this.profile.gstin &&
      this.profile.pan &&
      this.profile.aadhaarNumber &&
      this.profile.aadhaarPhoto &&
      this.profile.liveImage;

    const hasBank =
      this.profile.bankName &&
      this.profile.ifsc &&
      this.profile.accountNumber;

    if (hasKYC && hasBank) {
      this.verificationStatus = 'verified';
    } else if (hasKYC || hasBank) {
      this.verificationStatus = 'pending';
    } else {
      this.verificationStatus = 'incomplete';
    }
  }

  onSubmit() {
    this.checkVerificationStatus();
    this.isEditing = false;

    this.profileService.saveProfile(this.profile, this.kycDocs, this.bankProof).subscribe({
      next: () => alert("Profile Saved Successfully!"),
      error: () => alert("Error saving profile!")
    });
  }

  deleteProfile() {
    if (confirm("Are you sure you want to delete this profile?")) {
      this.profileService.deleteProfile().subscribe({
        next: () => {
          alert("Profile Deleted Successfully!");
          this.profile = {};
          this.kycDocs = undefined;
          this.bankProof = undefined;
        },
        error: () => alert("Error deleting profile!")
      });
    }
  }
}

