import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ProductsResponse } from '../Interfaces/products.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {

private readonly httpClient=inject(HttpClient);

getProducts():Observable<ProductsResponse> {
    return this.httpClient.get<ProductsResponse>('https://fakestoreapi.com/products');
  }

}
