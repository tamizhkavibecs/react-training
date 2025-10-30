import React from 'react'

export default function Child3({ dataReceive }) {
    const childFucntion = () => {
        let childData = " this is from child"
        dataReceive(childData)
    }
    return (
        <>
            <button className='btn btn-warning mx-4' onClick={childFucntion}> click here </button>
        </>
    )
}
