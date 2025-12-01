import React, { useState } from 'react'

const Counter = () => {
    const [data,setData]=useState(0);

    const handleIncrement=()=> {
        setData(data+1)

    }



  return (
    <div>
        count:{data}
        <button onClick={handleIncrement}>Increment</button>
    </div>

  )
}
  
export default Counter