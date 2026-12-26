import { Component, inject } from '@angular/core';
import { HeaderComponent } from '../../component/header/header.component';
import { MovieCategoryComponent } from '../../component/movie-category/movie-category.component';
import { MovieService } from '../../services/movie.service';
import { Movies } from '../../types/movies';
import { tmdbConfig } from '../../constants/config';
import { FooterComponent } from '../../component/footer/footer.component';

@Component({
  selector: 'app-browse',
  standalone: true,
  imports: [HeaderComponent, MovieCategoryComponent, FooterComponent],
  templateUrl: './browse.component.html',
  styleUrl: './browse.component.css',
})
export class BrowseComponent {
  movieService = inject(MovieService);

  popularMovies: Movies[] = [];
  nowPlayingMovies: Movies[] = [];
  topRatedMovies: Movies[] = [];
  upComingMovies: Movies[] = [];
  bannerMovie!: Movies;
  tmdbConfig=tmdbConfig;

  ngOnInit() {
    this.movieService.getPopularMovies().subscribe((res: any) => {
      console.log(res);
      this.popularMovies = res.results;
      this.bannerMovie=this.popularMovies[0];
      this.movieService.getMovieVideos(this.bannerMovie.id).subscribe((res)=> {
        console.log(res);
      })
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
