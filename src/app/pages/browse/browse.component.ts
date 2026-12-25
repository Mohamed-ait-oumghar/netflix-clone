import { Component, inject } from '@angular/core';
import { HeaderComponent } from '../../component/header/header.component';
import { MovieCategoryComponent } from '../../component/movie-category/movie-category.component';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-browse',
  standalone: true,
  imports: [HeaderComponent, MovieCategoryComponent],
  templateUrl: './browse.component.html',
  styleUrl: './browse.component.css',
})
export class BrowseComponent {
  movieService = inject(MovieService);

  popularMovies: any[] = [];
  nowPlayingMovies: any[] = [];
  topRatedMovies: any[] = [];
  upComingMovies: any[] = [];

  ngOnInit() {
    this.movieService.getPopularMovies().subscribe((res: any) => {
      console.log(res);
      this.popularMovies = res.results;
    });

    this.movieService.getNowPlayingMovies().subscribe((res: any) => {
      console.log(res);
      this.nowPlayingMovies = res.results;
    });

    this.movieService.getTopRatedMovies().subscribe((res: any) => {
      console.log(res);
      this.topRatedMovies = res.results;
    });

    this.movieService.getUpcomingMovies().subscribe((res: any) => {
      console.log(res);
      this.upComingMovies = res.results;
    });
  }
}
