// Utility helper to create a track object from a File (MP3)
export function addMp3(file){
  if (!file) return null
  const id = `${Date.now()}-${Math.random().toString(36).slice(2,9)}`
  const src = URL.createObjectURL(file)
  const title = file.name || 'untitled.mp3'
  return { id, title, src, file }
}

export function revokeTrack(track){
  if (track && track.src) {
    try { URL.revokeObjectURL(track.src) } catch(e){}
  }
}
