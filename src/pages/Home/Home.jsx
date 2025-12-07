import React from 'react'
import Hero from '../../components/Hero'
import MovieCard from '../../components/MovieCard'

export default function Home(){
  return (
    <div className="home container">
      <Hero />
      <section>
        <h2>Trending</h2>
        <div className="grid">
          {/* Movie cards will be mapped here */}
          <MovieCard movie={{title:'Sample Movie', poster:''}} />
        </div>
      </section>
    </div>
  )
}
