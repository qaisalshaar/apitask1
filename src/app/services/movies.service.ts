import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { MoviesResponse } from '../Interfaces/movies.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {


private readonly httpClient = inject(HttpClient);



  public getMovies():Observable<MoviesResponse> {
    return this.httpClient.get<MoviesResponse>('https://api.themoviedb.org/3/trending/all/day?api_key=e7b7cec56822b2e69d230ca5ebdc5bf1&language=en-US');
  } }