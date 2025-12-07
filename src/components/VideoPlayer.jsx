import React from 'react'

export default function VideoPlayer({src}){
  return (
    <video controls className="w-full max-h-[70vh]">
      <source src={src} />
      Your browser does not support the video tag.
    </video>
  )
}
