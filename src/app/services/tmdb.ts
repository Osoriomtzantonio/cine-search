import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Movie, MovieDetail, TMDBResponse } from '../models/movie.model';

@Injectable({
  providedIn: 'root',
})
export class TmdbService {

  // Datos de ejemplo de películas
  private mockMovies: Movie[] = [
    {
      id: 1,
      title: 'El Caballero de la Noche',
      overview: 'Batman enfrenta al Joker en una batalla por el alma de Ciudad Gótica. Una obra maestra del cine de superhéroes que redefine el género.',
      poster_path: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1280&h=720&fit=crop',
      release_date: '2008-07-18',
      vote_average: 9.0,
      vote_count: 25000,
      genre_ids: [28, 80, 18],
      popularity: 95.5,
      media_type: 'movie'
    },
    {
      id: 2,
      title: 'Inception',
      overview: 'Un ladrón que roba secretos del subconsciente es dado la oportunidad de redimirse plantando una idea en la mente de alguien.',
      poster_path: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1280&h=720&fit=crop',
      release_date: '2010-07-16',
      vote_average: 8.8,
      vote_count: 30000,
      genre_ids: [28, 878, 53],
      popularity: 92.3,
      media_type: 'movie'
    },
    {
      id: 3,
      title: 'Interestelar',
      overview: 'Un grupo de exploradores viaja a través de un agujero de gusano en el espacio en un intento de asegurar la supervivencia de la humanidad.',
      poster_path: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=1280&h=720&fit=crop',
      release_date: '2014-11-07',
      vote_average: 8.6,
      vote_count: 28000,
      genre_ids: [18, 878],
      popularity: 88.7,
      media_type: 'movie'
    },
    {
      id: 4,
      title: 'Pulp Fiction',
      overview: 'Las vidas de dos sicarios, un boxeador, la esposa de un gánster y dos bandidos se entrelazan en cuatro historias de violencia y redención.',
      poster_path: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1280&h=720&fit=crop',
      release_date: '1994-10-14',
      vote_average: 8.9,
      vote_count: 26000,
      genre_ids: [53, 80],
      popularity: 85.2,
      media_type: 'movie'
    },
    {
      id: 5,
      title: 'Matrix',
      overview: 'Un hacker descubre que la realidad es una simulación creada por máquinas para esclavizar a la humanidad.',
      poster_path: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1280&h=720&fit=crop',
      release_date: '1999-03-31',
      vote_average: 8.7,
      vote_count: 24000,
      genre_ids: [28, 878],
      popularity: 90.1,
      media_type: 'movie'
    },
    {
      id: 6,
      title: 'Forrest Gump',
      overview: 'La historia de un hombre con un coeficiente intelectual bajo que sin darse cuenta influye en varios eventos históricos.',
      poster_path: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1280&h=720&fit=crop',
      release_date: '1994-07-06',
      vote_average: 8.8,
      vote_count: 25500,
      genre_ids: [18, 35],
      popularity: 87.3,
      media_type: 'movie'
    },
    {
      id: 7,
      title: 'El Padrino',
      overview: 'El envejecido patriarca de una dinastía del crimen organizado transfiere el control de su imperio clandestino a su reacio hijo.',
      poster_path: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1280&h=720&fit=crop',
      release_date: '1972-03-24',
      vote_average: 9.2,
      vote_count: 18000,
      genre_ids: [18, 80],
      popularity: 93.8,
      media_type: 'movie'
    },
    {
      id: 8,
      title: 'Gladiador',
      overview: 'Un general romano es traicionado y su familia asesinada por el corrupto hijo del emperador. Busca venganza como gladiador.',
      poster_path: 'https://images.unsplash.com/photo-1533613220915-609f661a6fe1?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1533613220915-609f661a6fe1?w=1280&h=720&fit=crop',
      release_date: '2000-05-05',
      vote_average: 8.5,
      vote_count: 15000,
      genre_ids: [28, 18, 12],
      popularity: 84.6,
      media_type: 'movie'
    },
    {
      id: 9,
      title: 'Titanic',
      overview: 'Una aristócrata de diecisiete años se enamora de un artista amable pero pobre a bordo del lujoso y malogrado RMS Titanic.',
      poster_path: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=1280&h=720&fit=crop',
      release_date: '1997-12-19',
      vote_average: 7.9,
      vote_count: 23000,
      genre_ids: [18, 10749],
      popularity: 89.4,
      media_type: 'movie'
    },
    {
      id: 10,
      title: 'Avatar',
      overview: 'Un marine parapléjico es enviado al mundo Pandora en una misión única, pero se encuentra dividido entre seguir órdenes y proteger al mundo.',
      poster_path: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1280&h=720&fit=crop',
      release_date: '2009-12-18',
      vote_average: 7.6,
      vote_count: 28000,
      genre_ids: [28, 12, 14, 878],
      popularity: 91.2,
      media_type: 'movie'
    },
    {
      id: 11,
      title: 'El Señor de los Anillos',
      overview: 'Un hobbit debe destruir un anillo mágico poderoso antes de que caiga en manos equivocadas y provoque la destrucción del mundo.',
      poster_path: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1280&h=720&fit=crop',
      release_date: '2001-12-19',
      vote_average: 8.8,
      vote_count: 24000,
      genre_ids: [12, 14, 28],
      popularity: 94.5,
      media_type: 'movie'
    },
    {
      id: 12,
      title: 'Jurassic Park',
      overview: 'Un parque temático sufre una falla de seguridad y los dinosaurios clonados quedan sueltos, poniendo en peligro a los visitantes.',
      poster_path: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?w=400&h=600&fit=crop',
      backdrop_path: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?w=1280&h=720&fit=crop',
      release_date: '1993-06-11',
      vote_average: 8.1,
      vote_count: 15000,
      genre_ids: [12, 878, 53],
      popularity: 86.7,
      media_type: 'movie'
    }
  ];

  constructor() {}

  // Obtener películas populares
  getPopularMovies(page: number = 1): Observable<TMDBResponse> {
    return of({
      page: 1,
      results: this.mockMovies.slice(0, 8),
      total_pages: 1,
      total_results: this.mockMovies.length
    });
  }

  // Obtener películas mejor calificadas
  getTopRatedMovies(page: number = 1): Observable<TMDBResponse> {
    const sorted = [...this.mockMovies].sort((a, b) => b.vote_average - a.vote_average);
    return of({
      page: 1,
      results: sorted.slice(0, 8),
      total_pages: 1,
      total_results: sorted.length
    });
  }

  // Obtener próximos estrenos
  getUpcomingMovies(page: number = 1): Observable<TMDBResponse> {
    const upcoming = [...this.mockMovies].sort((a, b) =>
      new Date(b.release_date).getTime() - new Date(a.release_date).getTime()
    );
    return of({
      page: 1,
      results: upcoming.slice(0, 8),
      total_pages: 1,
      total_results: upcoming.length
    });
  }

  // Buscar películas y series
  searchMulti(query: string, page: number = 1): Observable<TMDBResponse> {
    const filtered = this.mockMovies.filter(movie =>
      movie.title.toLowerCase().includes(query.toLowerCase())
    );
    return of({
      page: 1,
      results: filtered,
      total_pages: 1,
      total_results: filtered.length
    });
  }

  // Obtener detalles de película
  getMovieDetails(id: number): Observable<MovieDetail> {
    const movie = this.mockMovies.find(m => m.id === id) || this.mockMovies[0];
    const detail: MovieDetail = {
      ...movie,
      runtime: 142,
      genres: [
        { id: 28, name: 'Acción' },
        { id: 878, name: 'Ciencia Ficción' },
        { id: 18, name: 'Drama' }
      ],
      status: 'Released',
      tagline: 'Una película inolvidable',
      budget: 150000000,
      revenue: 850000000,
      credits: {
        cast: [
          {
            id: 1,
            name: 'Leonardo DiCaprio',
            character: 'Protagonista',
            profile_path: 'https://i.pravatar.cc/300?img=12'
          },
          {
            id: 2,
            name: 'Morgan Freeman',
            character: 'Mentor',
            profile_path: 'https://i.pravatar.cc/300?img=13'
          },
          {
            id: 3,
            name: 'Scarlett Johansson',
            character: 'Co-protagonista',
            profile_path: 'https://i.pravatar.cc/300?img=45'
          },
          {
            id: 4,
            name: 'Tom Hanks',
            character: 'Antagonista',
            profile_path: 'https://i.pravatar.cc/300?img=33'
          },
          {
            id: 5,
            name: 'Meryl Streep',
            character: 'Personaje Secundario',
            profile_path: 'https://i.pravatar.cc/300?img=47'
          },
          {
            id: 6,
            name: 'Denzel Washington',
            character: 'Aliado',
            profile_path: 'https://i.pravatar.cc/300?img=15'
          }
        ],
        crew: []
      }
    };
    return of(detail);
  }

  // Obtener detalles de serie
  getTVDetails(id: number): Observable<MovieDetail> {
    return this.getMovieDetails(id);
  }

  // Obtener URL de imagen
  getImageUrl(path: string, size: string = 'w500'): string {
    if (!path) return 'https://via.placeholder.com/500x750/667eea/ffffff?text=Sin+Imagen';
    return path;
  }
}
