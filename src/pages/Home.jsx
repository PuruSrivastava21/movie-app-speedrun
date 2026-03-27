import React, { useEffect, useState } from 'react'
import MovieCard from '../componens/MovieCard'
import "../css/Home.css"
import { searchtMovies, getMovies } from '../services/api'

const Home = () => {

    const [searchQuery, setSearchQuery] = useState("");


    const [movies, setMovies] = useState([]);


    const [error, setError] = useState(null);


    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadMovies = async () => {
            try {
                const popularMovies = await getMovies()
                setMovies(popularMovies)
            }
            catch (e) {
                setError("failed to load movies")
                console.log(err);

            }
            finally { setLoading(false) }
        }

        loadMovies()
    }, [])


    const handleSearch = async(e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return
        if (loading) return

        setLoading(true)
        try {
            const searchResults = await searchtMovies(searchQuery)
            setMovies(searchResults)
            setError(null)

        } catch (error) {
            setError("failed to search...")
            console.log(error);
            
        }finally{setLoading(false)}
    };


    return (
        <div className='home'>
            <form onSubmit={handleSearch} className='search-form'>
                <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder='Search for movies...' className='search-input' />
                <button type='submit'>Search</button>
            </form>
            {error && <div className='error-message'>{error}</div>}
            {loading ? (
                <div className='loading'>Loading...</div>
            ) : (
                <div className="movies-grid">
                    {movies.map((movie) => <MovieCard movie={movie} key={movie.id} />)}
                </div>
            )}

        </div>
    )
}

export default Home