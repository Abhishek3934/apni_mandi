import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsDashboardService {

  // Your backend API base URL
  private apiBase = "https://localhost:7237/api/Products";
  // Example URLs:
  // GET    /api/Products
  // GET    /api/Products/{id}
  // POST   /api/Products
  // PUT    /api/Products/{id}
  // DELETE /api/Products/{id}

  constructor(private http: HttpClient) {}

  // ----------------------------------------------
  // GET ALL PRODUCTS
  // ----------------------------------------------
  getAllProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiBase);
  }

  // ----------------------------------------------
  // GET PRODUCT BY ID
  // ----------------------------------------------
  getProductById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiBase}/${id}`);
  }

  // ----------------------------------------------
  // SEARCH PRODUCTS (name or sku)
  // ----------------------------------------------
  searchProducts(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBase}/search/${query}`);
  }

  // ----------------------------------------------
  // SORT PRODUCTS BY FIELD (price, name, date)
  // ----------------------------------------------
  sortProducts(field: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBase}/sort/${field}`);
  }

  // ----------------------------------------------
  // ADD PRODUCT
  // ----------------------------------------------
  addProduct(product: any): Observable<any> {
    return this.http.post(this.apiBase, product);
  }

  // ----------------------------------------------
  // UPDATE PRODUCT (Edit)
  // ----------------------------------------------
  updateProduct(id: number, product: any): Observable<any> {
    return this.http.put(`${this.apiBase}/${id}`, product);
  }

  // ----------------------------------------------
  // DELETE PRODUCT
  // ----------------------------------------------
  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiBase}/${id}`);
  }

  // ----------------------------------------------
  // TOGGLE VISIBILITY (Public <-> Draft)
  // ----------------------------------------------
  toggleVisibility(id: number): Observable<any> {
    return this.http.put(`${this.apiBase}/toggle/${id}`, {});
  }
}

