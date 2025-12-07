import React from 'react'

export default function MovieCard({movie}){
  return (
    <article className="movie-card">
      <img src={movie?.poster} alt={movie?.title} />
      <h3>{movie?.title}</h3>
    </article>
  )
}
