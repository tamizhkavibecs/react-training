import React from 'react'
import Child3 from './Child3'
import { useState } from 'react'

export default function Parent() {
    const [data, setData] = useState("this is from parent")


    const parentDataFunction = (data) => {
        setData(data)
    }

    return (
        <>
            <Child3 dataReceive={parentDataFunction} />
            <p className='text-secondary mx-4'>data : {data}</p>
        </>
    )
}
