import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = 'https://api.sunriseproducts.com';

  getFeaturedProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBaseUrl}/product/api/product`);
  }

  getCatalog(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBaseUrl}/catalog/api/catalog`);
  }

  getTestimonials(): Observable<any[]> {
    return this.http.get<any[]>('/assets/mock-testimonials.json');
  }
}
