import React from 'react'
import { useParams } from 'react-router-dom'

export default function MovieDetails(){
  const { id } = useParams()
  return (
    <div className="container">
      <h2>Movie details - {id}</h2>
      {/* trailer modal and info here */}
    </div>
  )
}
