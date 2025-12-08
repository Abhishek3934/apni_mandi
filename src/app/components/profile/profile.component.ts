// // import { Component, OnInit, OnDestroy } from '@angular/core';

// // @Component({
// //   selector: 'app-profile',
// //   templateUrl: './profile.component.html',
// //   styleUrls: ['./profile.component.css']
// // })
// // export class ProfileComponent implements OnInit, OnDestroy {

// //   // ------------------- EDIT MODE -------------------
// //   isEditing: boolean = true;   // <-- added

// //   profile: any = {
// //     shopName: '',
// //     ownerName: '',
// //     primaryPhone: '',
// //     alternatePhone: '',
// //     email: '',
// //     shopType: '',
// //     street: '',
// //     city: '',
// //     state: '',
// //     pincode: '',
// //     mapPin: '',
// //     serviceRadius: '',
// //     gstin: '',
// //     pan: '',
// //     aadhaarNumber: '',
// //     aadhaarPhoto: '',
// //     liveImage: '',
// //     verificationStatus: 'pending',
// //     bankName: '',
// //     ifsc: '',
// //     accountNumber: '',
// //     operatingHours: '',
// //     shopDescription: '',
// //     categoriesServed: '',
// //     socialMedia: ''
// //   };

// //   kycDocs: any;
// //   bankProof: any;

// //   verificationStatus: string = 'incomplete';

// //   private scrollListener = () => {
// //     const nav = document.querySelector('nav');
// //     if (nav) {
// //       if (window.scrollY > 50) {
// //         nav.classList.add('scrolled');
// //       } else {
// //         nav.classList.remove('scrolled');
// //       }
// //     }
// //   };

// //   ngOnInit(): void {
// //     window.addEventListener('scroll', this.scrollListener);
// //     this.checkVerificationStatus();
// //   }

// //   ngOnDestroy(): void {
// //     window.removeEventListener('scroll', this.scrollListener);
// //   }

// //   // ---------------- BUTTON HANDLER -----------------
// //   enableEdit() {
// //     this.isEditing = true;
// //   }

// //   // ---------- FILE UPLOAD HANDLERS ----------
// //   onFileUpload(event: any) {
// //     this.kycDocs = event.target.files[0];
// //   }

// //   onBankProofUpload(event: any) {
// //     this.bankProof = event.target.files[0];
// //   }

// //   onFileSelect(event: any, type: string) {
// //     const file = event.target.files[0];
// //     this.profile[type] = file;
// //     this.checkVerificationStatus();
// //   }

// //   // ---------- AUTO VERIFICATION LOGIC ----------
// //   checkVerificationStatus() {

// //     const hasKYC =
// //       this.profile.gstin &&
// //       this.profile.pan &&
// //       this.profile.aadhaarNumber &&
// //       this.profile.aadhaarPhoto &&
// //       this.profile.liveImage;

// //     const hasBank =
// //       this.profile.bankName &&
// //       this.profile.ifsc &&
// //       this.profile.accountNumber;

// //     if (hasKYC && hasBank) {
// //       this.verificationStatus = 'verified';
// //     } else if (hasKYC || hasBank) {
// //       this.verificationStatus = 'pending';
// //     } else {
// //       this.verificationStatus = 'incomplete';
// //     }
// //   }

// //   // ---------- FORM SUBMIT ----------
// //   onSubmit() {
// //     this.checkVerificationStatus();
// //     this.isEditing = false; // <-- added (disable editing after save)

// //     // Save locally
// //     localStorage.setItem('userProfile', JSON.stringify(this.profile));

// //     alert("Profile Saved Successfully!");
// //   }

// //   // ---------- DELETE PROFILE ----------
// //   deleteProfile() {
// //     if (confirm("Are you sure you want to delete this profile?")) {
// //       console.log("Profile Deleted");
// //       alert("Profile Deleted Successfully!");
// //     }
// //   }

// // }


// import { Component, OnInit, OnDestroy } from '@angular/core';
// import { ProfileService } from '../../profile.service';

// @Component({
//   selector: 'app-profile',
//   templateUrl: './profile.component.html',
//   styleUrls: ['./profile.component.css']
// })
// export class ProfileComponent implements OnInit, OnDestroy {

//   isEditing: boolean = true;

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

//   kycDocs?: File;
//   bankProof?: File;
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

//   constructor(private profileService: ProfileService) { }

//   ngOnInit(): void {
//     window.addEventListener('scroll', this.scrollListener);
//     this.loadProfile();
//   }

//   ngOnDestroy(): void {
//     window.removeEventListener('scroll', this.scrollListener);
//   }

//   loadProfile() {
//     this.profileService.getProfile().subscribe({
//       next: (data) => {
//         if (data) {
//           this.profile = data;
//           this.checkVerificationStatus();
//         }
//       },
//       error: (err) => console.error('Error fetching profile', err)
//     });
//   }

//   enableEdit() {
//     this.isEditing = true;
//   }

//   onFileUpload(event: any) {
//     this.kycDocs = event.target.files[0];
//   }

//   onBankProofUpload(event: any) {
//     this.bankProof = event.target.files[0];
//   }

//   onFileSelect(event: any, type: string) {
//     this.profile[type] = event.target.files[0];
//     this.checkVerificationStatus();
//   }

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

//   // onSubmit() {
//   //   this.checkVerificationStatus();
//   //   this.isEditing = false;

//   //   this.profileService.saveProfile(this.profile, this.kycDocs, this.bankProof).subscribe({
//   //     next: () => alert("Profile Saved Successfully!"),
//   //     error: () => alert("Error saving profile!")
//   //   });
//   // }

//   onSubmit() {
//     this.checkVerificationStatus();
//     this.isEditing = false;

//     console.log("Profile Data sent to backend:", this.profile);
//     console.log("KYC Doc:", this.kycDocs);
//     console.log("Bank Proof:", this.bankProof);

//     this.profileService.saveProfile(this.profile, this.kycDocs, this.bankProof).subscribe({
//       next: (response) => {
//         console.log("Response from backend:", response);
//         alert("Profile Saved Successfully!");
//       },
//       error: (err) => {
//         console.error("Error saving profile:", err);
//         alert("Error saving profile!");
//       }
//     });
//   }


//   deleteProfile() {
//     if (confirm("Are you sure you want to delete this profile?")) {
//       this.profileService.deleteProfile().subscribe({
//         next: () => {
//           alert("Profile Deleted Successfully!");
//           this.profile = {};
//           this.kycDocs = undefined;
//           this.bankProof = undefined;
//         },
//         error: () => alert("Error deleting profile!")
//       });
//     }
//   }
// }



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
// ---------------------------------------------------------------------------

// import { Component, OnInit, OnDestroy } from '@angular/core';
// import { ProfileService } from '../../profile.service';

// @Component({
//   templateUrl: './profile.component.html',
//   styleUrls: ['./profile.component.css']
// })
// export class ProfileComponent implements OnInit, OnDestroy {

//   isEditing: boolean = true;

//   profile: any = {
//     userId: 38,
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
//     aadhaarPhoto: null,
//     liveImage: null,
//     profilePhoto: null,
//     payoutProof: null,
//     verificationStatus: 'pending',
//     bankName: '',
//     ifsc: '',
//     accountNumber: '',
//     operatingHours: '',
//     shopDescription: '',
//     categoriesServed: '',
//     socialMedia: ''
//   };

//   kycDocs?: File[];
//   bankProof?: File;
//   userId: string = '';  // <-- store logged-in userId
//   verificationStatus: string = 'incomplete';

//   private scrollListener = () => {
//     const nav = document.querySelector('nav');
//     if (nav) {
//       if (window.scrollY > 50) nav.classList.add('scrolled');
//       else nav.classList.remove('scrolled');
//     }
//   };

//   constructor(private profileService: ProfileService) { }

//   ngOnInit(): void {
//     window.addEventListener('scroll', this.scrollListener);

//     // Get logged-in userId from localStorage/sessionStorage
//     const user = localStorage.getItem('loggedInUser'); // example key
//     if (user) this.userId = JSON.parse(user).userId;

//     this.loadProfile();
//   }

//   ngOnDestroy(): void {
//     window.removeEventListener('scroll', this.scrollListener);
//   }

//   loadProfile() {
//     if (!this.userId) return;
//     this.profileService.getProfile().subscribe({
//       next: (data) => {
//         if (data) {
//           this.profile = data;
//           this.checkVerificationStatus();
//         }
//       }
//     });
//   }

//   enableEdit() { this.isEditing = true; }

//   onFileSelect(event: any, field: string) {
//     if (field === 'kycFiles') {
//       this.kycDocs = Array.from(event.target.files);
//     } else if (field === 'bankProof') {
//       this.bankProof = event.target.files[0];
//     } else {
//       this.profile[field] = event.target.files[0];
//     }
//     this.checkVerificationStatus();
//   }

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

//     if (hasKYC && hasBank) this.verificationStatus = 'verified';
//     else if (hasKYC || hasBank) this.verificationStatus = 'pending';
//     else this.verificationStatus = 'incomplete';
//   }

//   onSubmit() {
//     this.checkVerificationStatus();
//     this.isEditing = false;

//     const formData = new FormData();

//     // TEXT FIELDS (PascalCase required by backend)
//     formData.append("UserId", this.userId);
//     formData.append("ShopName", this.profile.shopName);
//     formData.append("OwnerName", this.profile.ownerName);
//     formData.append("PrimaryPhone", this.profile.primaryPhone);
//     formData.append("AlternatePhone", this.profile.alternatePhone);
//     formData.append("Email", this.profile.email);
//     formData.append("ShopType", this.profile.shopType);
//     formData.append("Street", this.profile.street);
//     formData.append("City", this.profile.city);
//     formData.append("State", this.profile.state);
//     formData.append("Pincode", this.profile.pincode);
//     formData.append("MapPin", this.profile.mapPin);
//     formData.append("ServiceRadius", this.profile.serviceRadius);
//     formData.append("Gstin", this.profile.gstin);
//     formData.append("Pan", this.profile.pan);
//     formData.append("AadhaarNumber", this.profile.aadhaarNumber);
//     formData.append("VerificationStatus", this.verificationStatus);
//     formData.append("BankName", this.profile.bankName);
//     formData.append("Ifsc", this.profile.ifsc);
//     formData.append("AccountNumber", this.profile.accountNumber);
//     formData.append("OperatingHours", this.profile.operatingHours);
//     formData.append("ShopDescription", this.profile.shopDescription);
//     formData.append("CategoriesServed", this.profile.categoriesServed);
//     formData.append("SocialMedia", this.profile.socialMedia);

//     // FILES (PascalCase field names)
//     if (this.profile.aadhaarPhoto) {
//       formData.append("AadhaarPhoto", this.profile.aadhaarPhoto);
//     }

//     if (this.profile.liveImage) {
//       formData.append("LiveImage", this.profile.liveImage);
//     }

//     if (this.profile.profilePhoto) {
//       formData.append("ProfilePhoto", this.profile.profilePhoto);
//     }

//     if (this.bankProof) {
//       formData.append("BankProof", this.bankProof);
//     }

//     if (this.profile.payoutProof) {
//       formData.append("PayoutProof", this.profile.payoutProof);
//     }

//     // MULTIPLE FILES
//     if (this.kycDocs && this.kycDocs.length > 0) {
//       this.kycDocs.forEach(file => {
//         formData.append("KycFiles", file);
//       });
//     }

//     // USER ID
//     formData.append("UserId", this.userId);


//     // API CALL
//     this.profileService.saveProfile(formData).subscribe({
//       next: () => alert('Profile Saved Successfully!'),
//       error: () => alert('Error saving profile!')
//     });
//   }


//   deleteProfile() {
//     if (confirm("Are you sure you want to delete this profile?")) {
//       this.profileService.deleteProfile().subscribe({
//         next: () => {
//           alert("Profile Deleted Successfully!");
//           this.profile = {};
//         }
//       });
//     }
//   }
// }



// --------------------------------------------------------------------------------

import { Component, OnInit, OnDestroy } from '@angular/core';
import { ProfileService } from '../../profile.service';

@Component({
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit, OnDestroy {

  isEditing: boolean = true;

  // 🔥 Profile text-only fields
  profile: any = {};

  // 🔥 REAL FILE VARIABLES (not inside profile)
  profilePhoto?: File;
  aadhaarPhoto?: File;
  liveImage?: File;
  kycDocs?: File[];
  bankProof?: File;

  userId: string = '';
  verificationStatus: string = 'incomplete';

  constructor(private profileService: ProfileService) { }

  ngOnInit(): void {
    const user = localStorage.getItem('loggedInUser');
    if (user) this.userId = JSON.parse(user).userId;
    this.loadProfile();
  }

  ngOnDestroy(): void { }

  loadProfile() {
    if (!this.userId) return;
    this.profileService.getProfile().subscribe({
      next: (data) => {
        if (data?.data?.length > 0) {
          this.profile = data.data[0];
          this.checkVerificationStatus();
        }
      },
      error: err => console.error(err)
    });
  }

  // ✅ FIXED FILE HANDLING – clean & safe
  onFileSelect(event: any, field: string) {
    const file = event.target.files[0];

    switch (field) {
      case 'profilePhoto':
        this.profilePhoto = file;
        break;
      case 'aadhaarPhoto':
        this.aadhaarPhoto = file;
        break;
      case 'liveImage':
        this.liveImage = file;
        break;
      case 'kycFiles':
        this.kycDocs = Array.from(event.target.files);
        break;
      case 'bankProof':
        this.bankProof = file;
        break;
    }

    this.checkVerificationStatus();
  }

  checkVerificationStatus() {
    const hasKYC =
      this.profile.gstin &&
      this.profile.pan &&
      this.profile.aadhaarNumber &&
      this.aadhaarPhoto &&
      this.liveImage;

    const hasBank =
      this.profile.bankName &&
      this.profile.ifsc &&
      this.profile.accountNumber;

    this.verificationStatus =
      hasKYC && hasBank ? 'verified'
        : (hasKYC || hasBank ? 'pending' : 'incomplete');
  }

  enableEdit() { this.isEditing = true; }

  onSubmit() {
    this.checkVerificationStatus();
    this.isEditing = false;

    const formData = new FormData();

    // ✅ Append text fields only
    Object.entries(this.profile).forEach(([key, value]) => {
      if (value === null || value === undefined) return;

      // Skip objects unless it's a Date or another primitive wrapper
      if (typeof value === 'object') return;

      formData.append(this.capitalize(key), String(value));
    });



    // ✅ Append FILES only if real File exists
    if (this.profilePhoto) {
      formData.append("ProfilePhoto", this.profilePhoto);
    }

    if (this.aadhaarPhoto) {
      formData.append("AadhaarPhoto", this.aadhaarPhoto);
    }

    if (this.liveImage) {
      formData.append("LiveImage", this.liveImage);
    }

    if (this.bankProof) {
      formData.append("PayoutProof", this.bankProof);
    }

    if (this.kycDocs?.length) {
      this.kycDocs.forEach(file => {
        formData.append("KycFiles", file);
      });
    }


    console.log("===== FORM DATA SENT TO BACKEND =====");

formData.forEach((value, key) => {
  console.log(key, value);
});


    this.profileService.saveProfile(formData).subscribe({
      next: (response) => {
        console.log("Saved Successfully", response);
        alert("Profile Saved Successfully!");
      },
      error: (err) => {
        console.error("Error saving profile:", err);
        alert("Error saving profile!");
      }
    });
  }

  capitalize(key: string) {
    return key.charAt(0).toUpperCase() + key.slice(1);
  }
}


