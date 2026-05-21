import { Children, createContext, useState } from "react";
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
export const EmojiContext = createContext()

const EmojiProvider = ({ children }) => {
    

    const emojisList = [
        {
            id: 0,
            emojiName: 'Face with stuck out tongue',
            emojiUrl:
                'https://assets.ccbp.in/frontend/react-js/face-with-stuck-out-tongue-img.png',
        },
        {
            id: 1,
            emojiName: 'Face with head bandage',
            emojiUrl:
                'https://assets.ccbp.in/frontend/react-js/face-with-head-bandage-img.png',
        },
        {
            id: 2,
            emojiName: 'Face with hugs',
            emojiUrl: 'https://assets.ccbp.in/frontend/react-js/face-with-hugs-img.png',
        },
        {
            id: 3,
            emojiName: 'Face with laughing',
            emojiUrl:
                'https://assets.ccbp.in/frontend/react-js/face-with-laughing-img.png',
        },
        {
            id: 4,
            emojiName: 'Laughing face with hand in front of mouth',
            emojiUrl:
                'https://assets.ccbp.in/frontend/react-js/face-with-laughing-with-hand-infront-mouth-img.png',
        },
        {
            id: 5,
            emojiName: 'Face with mask',
            emojiUrl: 'https://assets.ccbp.in/frontend/react-js/face-with-mask-img.png',
        },
        {
            id: 6,
            emojiName: 'Face with silence',
            emojiUrl:
                'https://assets.ccbp.in/frontend/react-js/face-with-silence-img.png',
        },
        {
            id: 7,
            emojiName: 'Face with stuck out tongue and winked eye',
            emojiUrl:
                'https://assets.ccbp.in/frontend/react-js/face-with-stuck-out-tongue-and-winking-eye-img.png',
        },
        {
            id: 8,
            emojiName: 'Grinning face with sweat',
            emojiUrl:
                'https://assets.ccbp.in/frontend/react-js/grinning-face-with-sweat-img.png',
        },
        {
            id: 9,
            emojiName: 'Smiling face with heart eyes',
            emojiUrl:
                'https://assets.ccbp.in/frontend/react-js/smiling-face-with-heart-eyes-img.png',
        },
        {
            id: 10,
            emojiName: 'Grinning face',
            emojiUrl: 'https://assets.ccbp.in/frontend/react-js/grinning-face-img.png',
        },
        {
            id: 11,
            emojiName: 'Smiling face with star eyes',
            emojiUrl:
                'https://assets.ccbp.in/frontend/react-js/smiling-face-with-star-eyes-img.png',
        },
    ]

    const [emoji, setEmoji] = useState(emojisList)
    const [clickedIds, setClickedIds] = useState([])
    const [score, setScore] = useState(0)
    const [topScore, setTopScore] = useState(0)
    const [status, setStatus] = useState("playing")
    const [lastScore, setLastScore] = useState(0)
    
    const shuffle = (arr) => {
        return [...arr].sort(() => Math.random() - 0.5)
    }

    const emojiClicks = (id) => {
        if(clickedIds.includes(id)){
            
            if(score > topScore){
                setTopScore(score)
            }
            setLastScore(score)
            setScore(0)
            setClickedIds([])
            setStatus("loose")
            toast.error('You Lost The Game')
            return
        }

        let newScore = score + 1
        setClickedIds([...clickedIds, id])
        setScore(prev => prev + 1)
        setEmoji(prev => shuffle(prev))

        if(newScore === emojisList.length){
            toast.success("You Win")
            setScore(0)
            setClickedIds([])
            setTopScore(12)
            setStatus("win")
        }
    }

    return (
        <>
        <ToastContainer position="top-center" autoClose={1500} />
        <EmojiContext.Provider value={
            {
                emojisList: emoji, 
                emojiClicks,    
                clickedIds, setClickedIds, 
                score, setScore,
                topScore, setTopScore,
                status, setStatus,
                lastScore
            }
        }>
            {children}
        </EmojiContext.Provider>
        </>
    )
}

export default EmojiProvider