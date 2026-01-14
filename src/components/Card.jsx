import React from 'react'
import '../style/Card.css'
import { useDispatch } from 'react-redux'
import { openCard } from '../redux/gameSlice';

function Card({ card }) {
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(openCard(card.id));
  };

  return (
    <div className='cards' onClick={handleClick}>
      {card.isOpen || card.isMatched ? card.icon : "?"}
    </div>
  );
}

export default Card
