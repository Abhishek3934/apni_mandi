import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileService } from '../../profile.service';
import { ProductsDashboardService } from '../../products-dashboard.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  profile: any = {};
  menuOpen = false;

  selectedProduct: any = null;

  searchQuery: string = "";
  sortOption: string = "";

  product: any = {};  // for edit navigation

  // Backend Lists
  originalProducts: any[] = [];
  dummyProducts: any[] = [];

  constructor(
    private router: Router,
    private profileService: ProfileService,
    private productService: ProductsDashboardService
  ) {
    const nav = history.state;

    if (nav && nav.product) {
      this.product = { ...nav.product };
      console.log("Editing product:", this.product);
    }
  }

  // ngOnInit(): void {

  //   // Load profile (no change)
  //   const userJson = localStorage.getItem('loggedInUser');
  //   const userId = userJson ? JSON.parse(userJson).userId : null;

  //   if (userId) {
  //     this.profileService.getProfile().subscribe((data) => {
  //       this.profile = data;
  //     });
  //   }

  //   // Load products from backend
  //   this.productService.getAllProducts().subscribe((data) => {
  //     this.originalProducts = data;
  //     this.dummyProducts = [...data];
  //   });

  //   // Close menu on outside click
  //   document.addEventListener("click", () => {
  //     this.menuOpen = false;
  //   });
  // }



  ngOnInit(): void {

    // Load profile (no change)
    const userJson = localStorage.getItem('loggedInUser');
    const userId = userJson ? JSON.parse(userJson).userId : null;

    if (userId) {
      this.profileService.getProfile().subscribe((data) => {
        this.profile = data;
      });
    }

    // ----------------------------------------------------
    // 🔥 DUMMY PRODUCTS (TEMPORARY)
    //     >>> UNCOMMENT this block for dummy data testing
    // ----------------------------------------------------

    this.originalProducts = [
      { id: 1, name: "Potato", price: 30, visibility: "Public" ,    imageUrl: "https://th.bing.com/th/id/OIP.GXJNMV5cdofhX474tR5YOQHaFA?w=282&h=191&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
},
      { id: 2, name: "Tomato", price: 40, visibility: "Public" },
      { id: 3, name: "Onion", price: 25, visibility: "Draft" },
      { id: 4, name: "Wheat Bag", price: 250, visibility: "Public" },
      { id: 5, name: "Rice Premium", price: 520, visibility: "Public" }
    ];

    this.dummyProducts = [...this.originalProducts];
    console.log("Dummy products loaded:", this.dummyProducts);
    // return; // ⛔ REMOVE this when connecting backend

    // ----------------------------------------------------
    // 🔥 DUMMY DATA END
    // ----------------------------------------------------


    // ----------------------------------------------------
    // Backend API call (use this when backend ready)
    // ----------------------------------------------------
    this.productService.getAllProducts().subscribe((data) => {
      this.originalProducts = data;
      this.dummyProducts = [...data];
    });

    // Close menu on outside click
    document.addEventListener("click", () => {
      this.menuOpen = false;
    });
  }


  toggleMenu(event: MouseEvent) {
    event.stopPropagation();
    this.menuOpen = !this.menuOpen;
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }

  // --------------------------------------------------
  // SEARCH (API VERSION)
  // --------------------------------------------------
  applySearch() {
    if (this.searchQuery.trim() === "") {
      this.dummyProducts = [...this.originalProducts];
      return;
    }

    this.productService.searchProducts(this.searchQuery)
      .subscribe(data => this.dummyProducts = data);
  }

  // --------------------------------------------------
  // SORT (API VERSION)
  // --------------------------------------------------
  applySort() {
    if (!this.sortOption) return;

    this.productService.sortProducts(this.sortOption)
      .subscribe(data => this.dummyProducts = data);
  }

  // --------------------------------------------------
  // VIEW PRODUCT (POPUP DATA)
  // --------------------------------------------------
  viewProduct(product: any) {
    this.selectedProduct = {
      ...product,  // copy all existing fields, including imageUrl
      brand: "Farm Fresh",
      category: "Grocery",
      subCategory: "Daily Essentials",
      unit: "1kg",
      mrp: product.price + 20,
      sellPrice: product.price,
      wholesalePrice: product.price - 10,
      longDesc: "This is a high-quality product sourced from trusted suppliers."
    };
  }


  // --------------------------------------------------
  // DELETE PRODUCT (API DELETE)
  // --------------------------------------------------
  deleteProduct(index: number) {
    const product = this.dummyProducts[index];

    this.productService.deleteProduct(product.id).subscribe(() => {

      this.dummyProducts.splice(index, 1);
      this.originalProducts = this.originalProducts.filter(p => p.id !== product.id);

    });
  }

  // --------------------------------------------------
  // TOGGLE VISIBILITY (API VERSION)
  // --------------------------------------------------
  editProduct(product: any) {

    // DUMMY MODE (no backend)
    if (product.visibility === "Public" || product.visibility === "Draft") {
      product.visibility = product.visibility === "Public" ? "Draft" : "Public";
      return;
    }

    // BACKEND MODE (API call)
    this.productService.toggleVisibility(product.id).subscribe((updated) => {
      product.visibility = updated.visibility;
    });
  }


  // --------------------------------------------------
  // OPEN EDIT FORM
  // --------------------------------------------------
  openEdit(product: any) {
    this.router.navigate(['/product-form'], {
      state: { product }
    });
  }

}

