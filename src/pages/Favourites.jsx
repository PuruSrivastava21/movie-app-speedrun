import React from 'react'
import "../css/Favourites.css"
import { useMovieContext } from '../context/MovieContext'
import MovieCard from '../componens/MovieCard'

const Favourites = () => {

  const { favourites } = useMovieContext()

  if (favourites.length === 0) {
    return (
      <div>
        <h2>No Favourites Yet</h2>
        <p>Start adding movies to your favourites</p>
      </div>
    )
  }

  return (
    <div className="favourites">
      {favourites.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default Favourites