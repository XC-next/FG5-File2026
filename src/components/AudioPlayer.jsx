import React, { useRef, useEffect } from 'react'

export default function AudioPlayer({ src, autoPlay = false }){
  const audioRef = useRef(null)

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      audioRef.current.play().catch(() => {})
    }
    return () => {
      // do not revoke here, the caller manages object URLs
    }
  }, [src, autoPlay])

  if (!src) return (
    <div className="audio-placeholder">No track selected</div>
  )

  return (
    <audio ref={audioRef} controls className="w-full">
      <source src={src} type="audio/mpeg" />
      Your browser does not support the audio element.
    </audio>
  )
}
