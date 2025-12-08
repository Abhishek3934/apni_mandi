import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiBase = 'https://localhost:7237/api/Auth'; // Replace with your backend URL

  constructor(private http: HttpClient) { }

  // Add new product with files
  addProduct(productData: any, thumbnail?: File, images?: File[], video?: File): Observable<any> {
    const formData = new FormData();

    formData.append('product', JSON.stringify(productData));

    if (thumbnail) {
      formData.append('thumbnail', thumbnail);
    }

    if (images) {
      images.forEach((file, index) => {
        formData.append('images', file);
      });
    }

    if (video) {
      formData.append('video', video);
    }

    return this.http.post(`${this.apiBase}/products`, formData);
  }

  // Update product (optional)
  updateProduct(productId: string, productData: any, thumbnail?: File, images?: File[], video?: File): Observable<any> {
    const formData = new FormData();
    formData.append('product', JSON.stringify(productData));

    if (thumbnail) formData.append('thumbnail', thumbnail);
    if (images) images.forEach((file) => formData.append('images', file));
    if (video) formData.append('video', video);

    return this.http.put(`${this.apiBase}/products/${productId}`, formData);
  }

  // Delete product
  deleteProduct(productId: string): Observable<any> {
    return this.http.delete(`${this.apiBase}/products/${productId}`);
  }

  // Fetch product list
  getProducts(): Observable<any> {
    return this.http.get(`${this.apiBase}/products`);
  }

  // Fetch single product
  getProductById(productId: string): Observable<any> {
    return this.http.get(`${this.apiBase}/products/${productId}`);
  }
}


