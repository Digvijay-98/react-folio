// import React from 'react'
import { GoNumber } from "react-icons/go";
import { IoIosAdd } from "react-icons/io";
import { FiMinus } from "react-icons/fi";
import { GrPowerReset } from "react-icons/gr";

import { useState } from "react"

export const CounterApp = () => {
    const [count, setCount] = useState(0)

    function handleIncrement(){
        setCount(prev => prev + 1)
        console.log(count)
    }

    function handleDecrement(){
     setCount(p => p-1)   
    }
    function reset (){
        setCount(0)
    }



  return (
    <>
    <h3>Counter 
      <GoNumber />

    </h3>
    <h2>{count}</h2>
    <button className="btn btn-primary" onClick={()=> handleIncrement()}> Increament<IoIosAdd /></button>
    <button onClick={()=> handleDecrement()}> Decreament <FiMinus /></button>
    <button onClick={()=> reset()}> Reset <GrPowerReset /></button>


    </>
  )
}
