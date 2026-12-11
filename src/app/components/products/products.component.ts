import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { Products, ProductsResponse } from '../../Interfaces/products.interface';

@Component({
  selector: 'app-products',
  imports: [CurrencyPipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  protected readonly productList = signal<ProductsResponse>([]);
  protected readonly isLoading = signal(true);
  protected readonly loadError = signal<string | null>(null);
  protected readonly wishlistIds = signal<ReadonlySet<number>>(new Set<number>());
  protected readonly cartProductIds = signal<ReadonlySet<number>>(new Set<number>());
  protected readonly cartCount = signal(0);
  protected readonly cartStatus = signal('');

  ngOnInit(): void {
    this.getAllProducts();
  }

  protected getAllProducts(): void {
    this.isLoading.set(true);
    this.loadError.set(null);

    this.productsService.getProducts().subscribe({
      next: (res) => {
        this.productList.set(res);
        this.isLoading.set(false);
      },
      error: (error: unknown) => {
        console.error('Error fetching products:', error);
        this.loadError.set('Please check your connection and try again.');
        this.isLoading.set(false);
      },
    });
  }

  protected isWishlisted(productId: number): boolean {
    return this.wishlistIds().has(productId);
  }

  protected toggleWishlist(productId: number): void {
    this.wishlistIds.update((currentIds) => {
      const nextIds = new Set(currentIds);
      if (nextIds.has(productId)) {
        nextIds.delete(productId);
      } else {
        nextIds.add(productId);
      }
      return nextIds;
    });
  }

  protected isInCart(productId: number): boolean {
    return this.cartProductIds().has(productId);
  }

  protected addToCart(product: Products): void {
    this.cartCount.update((count) => count + 1);
    this.cartProductIds.update((currentIds) => new Set(currentIds).add(product.id));
    const itemLabel = this.cartCount() === 1 ? 'item' : 'items';
    this.cartStatus.set(`${product.title} added to your bag. ${this.cartCount()} ${itemLabel} in your bag.`);
  }
}