import React, { useEffect } from 'react'
import Card from './Card'
import '../style/Board.css'
import { useDispatch, useSelector } from 'react-redux';
import { closeCards, markMatched } from '../redux/gameSlice';
import Score from './Score';
import confetti from 'canvas-confetti';

function Board() {

    const dispatch = useDispatch();

    const cards = useSelector((state) => state.game.cards);
    const openedCards = useSelector((state) => state.game.openedCards);
    const status = useSelector((state) => state.game.status);

        console.log("openedCards", openedCards);
    useEffect (() => {
        if (status === "won") {
            confetti({
                particleCount: 160,
                spread: 70,
                origin: {y: 0.6},
            });
        }
        if (openedCards.length !== 2) return;

        const [id1, id2] = openedCards;

        const c1 = cards.find((c) => c.id === id1);
        const c2 = cards.find((c) => c.id === id2);

        if (!c1 || !c2) return;

        if (c1.icon === c2.icon) {
            dispatch(markMatched([id1, id2]));
        } else {
            const timer = setTimeout(() => {
                dispatch(closeCards([id1, id2]));
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [openedCards, cards, dispatch, status]);


  return (
    <div className='board-container'>
        
        <div className='top-bar'>
            <div className='titles'>
                <h1 className='game-title'>Hafıza Oyunu</h1>
                <p className='game-suptitle'>Oyun Tahtası</p>
            </div>

             <Score/>
        </div>

        <div className='board'>
            {cards.map((card) => (
                <Card key={card.id} card={card}/>
            ))}
        </div>
    </div>
  );
}

export default Board
