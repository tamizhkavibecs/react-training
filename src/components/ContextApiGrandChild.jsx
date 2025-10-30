import React from 'react'
import { myContext } from './ContextApi'
export default function ContextApiGrandChild() {
    return (
        <div>

            <myContext.Consumer>
                {
                    data => <div> data getting from ContexApi {data} </div>
                }
            </myContext.Consumer>
        </div>
    )
}
