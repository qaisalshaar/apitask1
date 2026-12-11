import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsComponent } from './products.component';

describe('ProductsComponent', () => {
  let component: ProductsComponent;
  let fixture: ComponentFixture<ProductsComponent>;
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTestingController = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProductsComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('renders products after the request completes', async () => {
    fixture.detectChanges();
    httpTestingController.expectOne('https://fakestoreapi.com/products').flush([
      {
        id: 1,
        title: 'Test product',
        price: 12.5,
        description: 'A test product',
        category: 'Test',
        image: 'test.jpg',
        rating: { rate: 4.5, count: 10 },
      },
    ]);

    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.product-title')?.textContent).toContain('Test product');
    const detailsButton: HTMLButtonElement = fixture.nativeElement.querySelector('.details-toggle');
    expect(detailsButton.textContent).toContain('Show details');
    expect(detailsButton.getAttribute('aria-expanded')).toBe('false');

    detailsButton.click();
    fixture.detectChanges();

    expect(detailsButton.textContent).toContain('Hide details');
    expect(detailsButton.getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelector('.product-desc')?.classList).toContain('is-expanded');
  });
});
