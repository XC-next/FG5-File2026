import { useEffect } from 'react'

export default function useKeyboardShortcuts(handler){
  useEffect(()=>{
    function onKey(e){ handler(e) }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  },[handler])
}
