import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoviesComponent } from './movies.component';

describe('MoviesComponent', () => {
  let component: MoviesComponent;
  let fixture: ComponentFixture<MoviesComponent>;
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MoviesComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTestingController = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(MoviesComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('loads movies when initialized', async () => {
    fixture.detectChanges();

    httpTestingController
      .expectOne((request) => request.url.includes('/trending/all/day'))
      .flush({
        results: [
          {
            adult: false,
            backdrop_path: '/vEfc6KRianTgAw66NXxNtHX0zap.jpg',
            genre_ids: [878, 28, 12],
            id: 1003596,
            title: 'Avengers: Doomsday',
            original_language: 'en',
            original_title: 'Avengers: Doomsday',
            overview: 'Beloved heroes face an existential threat.',
            popularity: 359.5619,
            poster_path: '/jzPwsojjFStf5lR5Nm07w2hH56G.jpg',
            release_date: '2026-12-15',
            video: false,
            vote_average: 7.4,
            vote_count: 17,
            media_type: 'movie',
          },
        ],
      });
    await fixture.whenStable();

    expect(component).toBeTruthy();
    expect(fixture.nativeElement.querySelector('.movie-title')?.textContent).toContain('Avengers: Doomsday');
    expect(fixture.nativeElement.querySelector('.movie-poster')?.getAttribute('src'))
      .toContain('/jzPwsojjFStf5lR5Nm07w2hH56G.jpg');
    expect(fixture.nativeElement.querySelector('.movie-backdrop')?.getAttribute('src'))
      .toContain('/vEfc6KRianTgAw66NXxNtHX0zap.jpg');
  });
});
