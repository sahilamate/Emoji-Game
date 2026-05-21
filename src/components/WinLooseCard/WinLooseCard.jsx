import React, { useContext } from 'react'
import "./WinLooseCard.css"
import { EmojiContext } from '../../context/EmojiContext'

const WinLooseCard = () => {

  const {status, setStatus, lastScore} = useContext(EmojiContext)

  return (
    <>
    
      {
        status === 'win' ? 
        <>

          <div className="win">
            <div className="game-score">
              <h1>You Win</h1>
              <h3>Best Score</h3>
              <p>12 / 12</p>
              <button onClick={() => setStatus("playing")}>Play Again</button>
            </div>
            <img src="https://assets.ccbp.in/frontend/react-js/won-game-img.png" alt="" />
          </div>
        </> 

        : <div className="win">
            <div className="game-score">
              <h1>You Loose</h1>
              <h3>Best Score</h3>
              <p>{lastScore} / 12</p>
              <button onClick={() => setStatus("playing")}>Play Again</button>
            </div>
            <img src="https://assets.ccbp.in/frontend/react-js/lose-game-img.png" alt="" />
          </div>
      }
    </>
  )
}

export default WinLooseCard
