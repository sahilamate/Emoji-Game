import React, { useContext } from 'react'
import "./EmojiCards.css"
import Navbar from "../Navbar/Navbar"
import { EmojiContext } from "../../context/EmojiContext"
import WinLooseCard from '../WinLooseCard/WinLooseCard'

const EmojiCards = () => {

  const { emojisList, emojiClicks, status } = useContext(EmojiContext)



  return (
    <>

      <div className='emoji-cards'>
        <Navbar />

        {
          status === "playing" ? 
          <ul>
              {
                emojisList.map((item) => (
                  <li key={item.id}>
                    <button onClick={() => emojiClicks(item.id)}><img src={item.emojiUrl} alt="" /></button>
                  </li>
                ))
              }
            </ul> :
            <> <WinLooseCard /> </>
            
          
            
        }

      </div>
    </>

  )
}

export default EmojiCards
