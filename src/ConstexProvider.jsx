import React from 'react'
import { createContext } from 'react'

export const UserContex=createContext();

export default function ConstexProvider({children}) {

    const host="http://localhost:7000"
  return (
    <div>
      <UserContex.Provider value={{host}}>
        {children}

      </UserContex.Provider>
    </div>
  )
}
