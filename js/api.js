export const API_KEY = "9c509a50d73edbea4b2bcbe226fd49ef";
export const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_URL = "https://image.tmdb.org/t/p/w200";

export async function fetchMovies(type) {
  try {
    const res = await fetch(
      `${BASE_URL}/movie/${type}?api_key=${API_KEY}&language=en-US&page=1`
    );
    if (!res.ok) throw new Error("Could not fetch data from TMDB API");
    return await res.json();
  } 
  catch (error) {
    throw error;
  }
}

export async function searchMovies(query) {
  try {
    const res = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
        query
      )}&language=en-US&page=1`
    );
    if (!res.ok) throw new Error("Could not fetch movie data");
    return await res.json();
  } 
  catch (error) {
    throw error;
  }
}

export async function searchPeople(query) {
  try {
    const res = await fetch(
      `${BASE_URL}/search/person?api_key=${API_KEY}&query=${encodeURIComponent(
        query
      )}&language=en-US&page=1`
    );
    if (!res.ok) throw new Error("Could not fetch person data");
    return await res.json();
  } 
  catch (error) {
    throw error;
  }
}
