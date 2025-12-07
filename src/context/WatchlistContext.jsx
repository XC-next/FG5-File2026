import React, { createContext, useState } from 'react'

export const WatchlistContext = createContext()

export function WatchlistProvider({children}){
  const [watchlist, setWatchlist] = useState([])
  return (
    <WatchlistContext.Provider value={{watchlist, setWatchlist}}>{children}</WatchlistContext.Provider>
  )
}
