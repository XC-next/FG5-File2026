import { useState, useEffect } from 'react'

export default function useFetchMovies(apiFn){
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    let mounted = true
    async function load(){
      try{
        const res = await (apiFn())
        if(mounted) setData(res)
      }catch(e){ if(mounted) setError(e) }
      finally{ if(mounted) setLoading(false) }
    }
    load()
    return ()=>{ mounted = false }
  },[apiFn])

  return { data, loading, error }
}
