import React from 'react'
import { useSelector } from 'react-redux'
import '../style/Scor.css'

function Score() {

  const score = useSelector((state) => state.game.score);

  return (
    <div className='score'>
      <span className='score-label'>Skor</span>
      <span className='score-value'>{ score }</span>
      
    </div>
  )
}

export default Score
