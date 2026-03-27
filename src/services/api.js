const API_KEY = "feed6629409047752587ac7ce0249315";

const BASE_URL = "https://api.themoviedb.org/3";
//https://www.themoviedb.org/settings/api
//https://www.themoviedb.org/


export const getMovies = async()=>{
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
    const data = await response.json()
    return data.results;
}

export const searchtMovies = async(query)=>{
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`)
    const data = await response.json()
    return data.results;
}

