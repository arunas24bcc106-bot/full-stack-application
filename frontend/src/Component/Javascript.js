import React from 'react'

const Javascript = () => {
    // const data=<h1>Hello world</h1>
    let name="Aruna"
    let login=true
    return (
        <div>
            {name}
            {login && <p>Hello world</p>}
        </div>
    )
}

export default Javascript