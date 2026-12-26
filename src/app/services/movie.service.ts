import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { tmdbConfig } from '../constants/config';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  httpService = inject(HttpClient);

  getHeader() {
    let headers = new HttpHeaders();
    headers = headers.append('accept', 'application/json');
    headers = headers.append(
      'Authorization',
      'Bearer ' + tmdbConfig.accessToken,
    );
    return headers;
  }

  getPopularMovies() {
    return this.httpService.get('https://api.themoviedb.org/3/movie/popular', {
      headers: this.getHeader(),
    });
  }

  getNowPlayingMovies() {
    return this.httpService.get(
      'https://api.themoviedb.org/3/movie/now_playing',
      { headers: this.getHeader() },
    );
  }

  getTopRatedMovies() {
    return this.httpService.get(
      'https://api.themoviedb.org/3/movie/top_rated',
      { headers: this.getHeader() },
    );
  }

  getUpcomingMovies() {
    return this.httpService.get('https://api.themoviedb.org/3/movie/upcoming', {
      headers: this.getHeader(),
    });
  }

  getMovieVideos(movieId:number) {
    const headers = this.getHeader();
    return this.httpService.get(
      `https://api.themoviedb.org/3/movie/${movieId}/videos`,
      {
        headers: headers,
      },
    );
  }
}
