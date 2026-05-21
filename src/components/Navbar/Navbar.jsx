import React, { useContext } from 'react'
import "./Navbar.css"
import { EmojiContext } from '../../context/EmojiContext'

const Navbar = () => {

  const { score, topScore , status} = useContext(EmojiContext)
  return (
    <div className='navbar'>
      <div className="navbar-left">
        <img src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png" alt="" />
        <h1>Emoji Game</h1>
      </div>

      {
        status === "playing" ?
          <>
            <div className="navbar-right">
              <p>Score: {score}</p>
              <p>Top Score: {topScore}</p>
            </div>
          </> : <></>
      }


    </div>
  )
}

export default Navbar
