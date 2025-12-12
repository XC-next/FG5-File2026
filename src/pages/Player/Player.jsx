import React, { useState } from 'react'
import AudioPlayer from '../../components/AudioPlayer'
import { addMp3, revokeTrack } from '../../utils/mp3'

export default function Player(){
  const [tracks, setTracks] = useState([])
  const [current, setCurrent] = useState(null)

  function handleFileChange(e){
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    const newTracks = files.map(f => addMp3(f)).filter(Boolean)
    setTracks(prev => {
      const merged = [...prev, ...newTracks]
      return merged
    })
    if (!current && newTracks[0]) setCurrent(newTracks[0])
    // clear the input so same file can be re-selected
    e.target.value = ''
  }

  function removeTrack(id){
    setTracks(prev => {
      const removed = prev.find(t => t.id === id)
      if (removed) revokeTrack(removed)
      return prev.filter(t => t.id !== id)
    })
    setCurrent(prev => (prev && prev.id === id ? null : prev))
  }

  return (
    <div className="player container">
      <h2>Player</h2>

      <label className="block mb-2">
        Add MP3 files
        <input type="file" accept="audio/mpeg,audio/mp3" multiple onChange={handleFileChange} />
      </label>

      <div className="mb-4">
        <AudioPlayer src={current?.src} />
      </div>

      <ul>
        {tracks.map(t => (
          <li key={t.id} className="flex items-center justify-between py-1">
            <button onClick={() => setCurrent(t)} className="mr-2">{t.title}</button>
            <div>
              <button onClick={() => removeTrack(t.id)} aria-label={`Remove ${t.title}`}>Remove</button>
            </div>
          </li>
        ))}
        {tracks.length === 0 && <li>No tracks added yet</li>}
      </ul>
    </div>
  )
}
