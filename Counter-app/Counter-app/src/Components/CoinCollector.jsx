// import React from 'react'

import { useState } from "react"
import { ToastContainer, toast } from 'react-toastify';

const CoinCollector = () => {
    const [coin, setcoin] = useState(50)
    const [level,  setlevel] = useState(1)

    function getCoins(){
        setcoin( prev => prev+20)
    }
    function lossCoins(){
        setcoin (p => p-10)
    }
    function jackpot (){
        setcoin(prev => prev+50)
    }
    function nextLevel(){
        if (coin >= 100) {
            setcoin(prev => prev-100)
            setlevel(prev => prev+1)
        } else {
            toast.warn("get More Coins!");
        }
    }
    function reset(){
        setlevel(1)
        setcoin(50)
    }


  return (
    <>
    <hr />
      <div>Coin Collector</div>
      <h2>coin:{coin}, level:{level}</h2>

      <button onClick={getCoins}>get Coins</button>
      <button onClick={lossCoins}>loss coins</button>
      <button onClick={jackpot}>jackpot</button>
      <button onClick={nextLevel}>next level</button>
      <button onClick={reset}>Reset</button>
      <ToastContainer  position="bottom-center"
autoClose={1000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="colored" />
    </>
  )
}

export default CoinCollector