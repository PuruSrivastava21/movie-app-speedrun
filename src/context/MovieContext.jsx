import React, { createContext, useContext, useEffect, useState } from 'react'

const MovieContext = createContext()


export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({ children }) => {

    const [favourites, setFavourites] = useState([])

    useEffect(() => {
        const storedFav = localStorage.getItem("favourites")
        if (storedFav) setFavourites(JSON.parse(storedFav))
    }, [])

    useEffect(() => {
        localStorage.setItem('favourites', JSON.stringify(favourites))
    }, [favourites])

    const addToFav = (movie)=>{
        setFavourites(prev =>[...prev, movie])
    }

    const removeFav = (movieId)=>{
        setFavourites(prev => prev.filter(movie => movie.id!== movieId))
    }

    const isFav = (movieId)=>{
        return favourites.some(movie => movie.id===movieId)
    }

    const value = {
        favourites,
        addToFav,
        removeFav,
        isFav
    }

    return <MovieContext.Provider value={value}>
        {children}
        </MovieContext.Provider>
}