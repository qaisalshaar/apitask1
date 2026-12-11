import { DecimalPipe, UpperCasePipe } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Movies, MoviesResponse } from '../../Interfaces/movies.interface';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-movies',
  imports: [DecimalPipe, UpperCasePipe],
  templateUrl: './movies.component.html',
  styleUrl: './movies.component.css',
})
export class MoviesComponent implements OnInit {
  private readonly moviesService = inject(MoviesService);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  protected moviesList: Movies[] = [];
  protected isLoading = true;
  protected loadError: string | null = null;
  protected expandedOverviewIds: ReadonlySet<number> = new Set<number>();

  ngOnInit(): void {
    this.getAllMovies();
  }

  protected getAllMovies(): void {
    this.isLoading = true;
    this.loadError = null;

    this.moviesService.getMovies().subscribe({
      next: (response: MoviesResponse) => {
        this.moviesList = response.results;
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Error fetching movies:', error);
        this.loadError = 'Please check your connection and try again.';
        this.isLoading = false;
        this.changeDetectorRef.markForCheck();
      },
    });
  }

  protected getMovieTitle(movie: Movies): string {
    return movie.title ?? movie.name ?? movie.original_title ?? movie.original_name ?? 'Untitled';
  }

  protected getReleaseDate(movie: Movies): string | null {
    return movie.release_date ?? movie.first_air_date ?? null;
  }

  protected getPosterUrl(posterPath: string): string {
    return `https://image.tmdb.org/t/p/w500${posterPath}`;
  }

  protected getBackdropUrl(backdropPath: string): string {
    return `https://image.tmdb.org/t/p/w780${backdropPath}`;
  }

  protected isOverviewExpanded(movieId: number): boolean {
    return this.expandedOverviewIds.has(movieId);
  }

  protected toggleOverview(movieId: number): void {
    const nextIds = new Set(this.expandedOverviewIds);
    if (nextIds.has(movieId)) {
      nextIds.delete(movieId);
    } else {
      nextIds.add(movieId);
    }
    this.expandedOverviewIds = nextIds;
  }
}