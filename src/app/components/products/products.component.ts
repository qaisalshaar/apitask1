import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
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
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  protected productList: ProductsResponse = [];
  protected isLoading = true;
  protected loadError: string | null = null;
  protected wishlistIds: ReadonlySet<number> = new Set<number>();
  protected cartProductIds: ReadonlySet<number> = new Set<number>();
  protected detailsExpandedIds: ReadonlySet<number> = new Set<number>();
  protected cartCount = 0;
  protected cartStatus = '';

  ngOnInit(): void {
    this.getAllProducts();
  }

  protected getAllProducts(): void {
    this.isLoading = true;
    this.loadError = null;

    this.productsService.getProducts().subscribe({
      next: (res) => {
        this.productList = res;
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Error fetching products:', error);
        this.loadError = 'Please check your connection and try again.';
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      },
    });
  }

  protected isWishlisted(productId: number): boolean {
    return this.wishlistIds.has(productId);
  }

  protected toggleWishlist(productId: number): void {
    const nextIds = new Set(this.wishlistIds);
    if (nextIds.has(productId)) {
      nextIds.delete(productId);
    } else {
      nextIds.add(productId);
    }
    this.wishlistIds = nextIds;
  }

  protected isInCart(productId: number): boolean {
    return this.cartProductIds.has(productId);
  }

  protected areDetailsExpanded(productId: number): boolean {
    return this.detailsExpandedIds.has(productId);
  }

  protected toggleDetails(productId: number): void {
    const nextIds = new Set(this.detailsExpandedIds);
    if (nextIds.has(productId)) {
      nextIds.delete(productId);
    } else {
      nextIds.add(productId);
    }
    this.detailsExpandedIds = nextIds;
  }

  protected addToCart(product: Products): void {
    this.cartCount += 1;
    this.cartProductIds = new Set(this.cartProductIds).add(product.id);
    const itemLabel = this.cartCount === 1 ? 'item' : 'items';
    this.cartStatus = `${product.title} added to your bag. ${this.cartCount} ${itemLabel} in your bag.`;
  }
}