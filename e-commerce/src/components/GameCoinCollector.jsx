import React from 'react'

const initialstate = {
    coin: 0,
    BonusCoin: 0,
    level: 1,
}
function reducer(state, action) {
    switch (action.type) {
        case 'collectCoin':
            return { ...state, coin: state.coin + 1 }
        case 'loseCoin':
            return { ...state, coin: state.coin - 1 }
        case 'AddCoinsCoin':
            return { ...state, coin: state.coin + 10 }
        case 'BonusCoin':
            return { ...state, BonusCoin: state.BonusCoin + 20 }
        case 'reset':
            return { ...state, coin: 0, BonusCoin: 0, level: 1 }
                case 'levelUp': {
                        const totalCoins = state.coin + state.BonusCoin
                        if (totalCoins >= 50) {
                                return {
                                        ...state,
                                        coin: totalCoins - 50,
                                        BonusCoin: 0,
                                        level: state.level + 1,
                                }
                        }
                        return state
                }
        default:
            return state
    }
}


const GameCoinCollector = () => {
    const [state, dispatch] = React.useReducer(reducer, initialstate)
    return (
        <>
            <div className="container">
                <h1>coin Collector</h1>
                <h2>Coin: {state.coin}</h2>
                <h2>Bonus Coin: {state.BonusCoin}</h2>
                <h2>Level: {state.level}</h2>
                <button onClick={() => dispatch({ type: 'collectCoin' })}>Collect Coin</button>
                <button onClick={() => dispatch({ type: 'AddCoinsCoin' })}>Add Coins</button>
                <button onClick={() => dispatch({ type: 'loseCoin' })}>Lose Coin</button>
                <button onClick={() => dispatch({ type: 'BonusCoin' })}>Bonus</button>
                <button onClick={() => dispatch({ type: 'levelUp' })}>Level Up</button>
                <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
            </div>
        </>
    )
}

export default GameCoinCollector