// // product-form.component.ts
// import { Component } from '@angular/core';

// interface ProductModel {
//   thumbLink?: string;
//   name?: string;
//   sku?: string;
//   brand?: string;
//   category?: string;
//   subCategory?: string;
//   shortDesc?: string;
//   images?: string;
//   video?: string;
//   unit?: string;
//   visibility?: string;
//   mrp?: number;
//   sellPrice?: number;
//   wholesalePrice?: number;
//   purchasePrice?: number;
//   discount?: number;
//   minOrder?: number;
//   maxOrder?: number;
//   minWholesaleOrders?: number;
//   longDesc?: string;
//   tags?: string;
//   variant?: string;
// }

// @Component({
//   selector: 'app-product-form',
//   templateUrl: './product-form.component.html',
//   styleUrls: ['./product-form.component.css']
// })
// export class ProductFormComponent {
//   product: ProductModel = {
//     unit: 'piece',
//     visibility: 'public'
//   };

//   onSubmit() {
//     // Replace with actual save logic (API call)
//     console.log('Product saved', this.product);
//     alert('Product saved (check console).');
//   }

//   resetForm(form: any) {
//     form.resetForm();
//     this.product = { unit: 'piece', visibility: 'public' };
//   }

//   deleteProduct() {
//     if (confirm('Delete this product?')) {
//       // perform delete action
//       this.product = { unit: 'piece', visibility: 'public' };
//       alert('Product deleted (demo).');
//     }
//   }
//   onThumbSelect(event: any) {
//     const file = event.target.files[0];
//     console.log("Thumbnail selected:", file);
//   }

//   onImagesSelect(event: any) {
//     const files = event.target.files;
//     console.log("Product images selected:", files);
//   }

//   onVideoSelect(event: any) {
//     const file = event.target.files[0];
//     console.log("Video selected:", file);
//   }


// }


import { Component } from '@angular/core';
import { ProductService } from '../../product.service'; // adjust path if needed

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent {
  product: any = { unit: 'piece', visibility: 'public' };
  thumbnailFile?: File;
  imageFiles: File[] = [];
  videoFile?: File;

  constructor(private productService: ProductService) {}

  onThumbSelect(event: any) {
    this.thumbnailFile = event.target.files[0];
  }

  onImagesSelect(event: any) {
    this.imageFiles = Array.from(event.target.files);
  }

  onVideoSelect(event: any) {
    this.videoFile = event.target.files[0];
  }

  onSubmit() {
    this.productService.addProduct(this.product, this.thumbnailFile, this.imageFiles, this.videoFile)
      .subscribe({
        next: (res) => alert('Product saved successfully!'),
        error: (err) => alert('Error saving product!')
      });
  }

  deleteProduct() {
    if (confirm('Delete this product?')) {
      // Replace with actual delete logic if product has ID
      alert('Product deleted (demo).');
      this.product = { unit: 'piece', visibility: 'public' };
      this.thumbnailFile = undefined;
      this.imageFiles = [];
      this.videoFile = undefined;
    }
  }

  resetForm(form: any) {
    form.resetForm();
    this.product = { unit: 'piece', visibility: 'public' };
    this.thumbnailFile = undefined;
    this.imageFiles = [];
    this.videoFile = undefined;
  }
}

