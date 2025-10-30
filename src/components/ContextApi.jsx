import React from 'react'
import ContextParent from './ContextApiParent'

export const myContext = React.createContext()//step -1
export default function ContextApi() {
    const products = "Samsung tv"
    return (
        <>
            <myContext.Provider value={products}>
                <ContextParent />
            </myContext.Provider>
        </>
    )
}
