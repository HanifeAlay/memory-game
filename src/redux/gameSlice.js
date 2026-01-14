import { createSlice } from "@reduxjs/toolkit";

const emojis = [
    "🥳", "🌟", "🦋", "😍",
    "🌸", "❄️", "☔️", "☕️",
    "🎁", "🎡", "💌", "🇹🇷",
];

const createCards = () => {
    let cards = [];

    emojis.forEach((emoji) => {
        cards.push(
            {
                id: crypto.randomUUID(),
                icon: emoji,
                isOpen: false,
                isMatched: false,
            },
            {
                id: crypto.randomUUID(), // benzersiz id eşeleşmesi için ileride sorun çıkarmaz.
                icon: emoji,
                isOpen: false, // açık mı kapalı mı
                isMatched: false, // eşleştimi ?
            }
        );
    });

    cards.push({
        id: crypto.randomUUID(),
        icon: "💝",
        isOpen: false,
        isMatched: false,
        isJoker: true,
    });
    return cards;
};

const shuffleCards = (cards) => {
    return [...cards].sort(() => Math.random() - 0.5); //redux için gerekli orjinal diziye dokunmadan kopyasını karıştırır.
}

const initialState = {
    cards: shuffleCards(createCards()),
    score: 0,
    openedCards: [],
    wrongCount: 0, // kaç yanlış yaptık 
    wrongLimit: 20, // kaç yanlışta gameover olacak 
    status: "playing"
};

const gameSlice = createSlice ({
    name : "game",
    initialState,
    reducers: {
        openCard: (state, action) => {
            const id = action.payload;

            // 1. kartı bul 
            const clickedCard = state.cards.find((card) => card.id === id);

            // kart bulunmadıysa çık 
            if (!clickedCard) return;

            // zaten eşleşmişse tekrar açma 
            if (clickedCard.isMatched) return;

            //zaten açıksa tekrar açma 
            if (clickedCard.isOpen) return;

            //aynı anda iki kart açıksa üçüncüyü açma 
            if (state.openedCards.length >= 2) return;

            // oyun bittiyse başka tıklanmasın
            if (state.status !== "playing") return; 

            // kartı aç 
            clickedCard.isOpen = true;

            // joker Kartsa otomatik eşleşmişse
            if (clickedCard.isJoker){
                clickedCard.isMatched = true;

                const allDone = state.cards.every((c) => c.isMatched || c.isJoker);
                if (allDone) state.status = "won";
                return;
            }

            // kart listesine ekle 
            state.openedCards.push(id);
        },

        closeCards: (state, action) => {
            const [id1, id2] = action.payload;

            const c1 = state.cards.find((c) => c.id === id1);
            const c2 = state.cards.find((c) => c.id === id2);

            if (c1) c1.isOpen = false;
            if (c2) c2.isOpen = false;

            state.openedCards = [];
            state.score = Math.max(0, state.score -10)
            state.wrongCount += 1;

            if (state.wrongCount >= state.wrongLimit){
                state.status = "lost";
            }
        },

        markMatched: (state, action) => {
            const [id1, id2] = action.payload;

            const c1 = state.cards.find((c) => c.id === id1);
            const c2 = state.cards.find((c) => c.id === id2);

            if (c1) c1.isMatched = true;
            if (c2) c2.isMatched = true;

            state.openedCards = [];
            state.score += 50;

            const allDone = state.cards.every((c) => c.isMatched || c.isJoker);
            if (allDone) {
                state.status = "won";
            }
        },

        resetGame: (state) => {
            state.cards = shuffleCards(createCards());
            state.score = 0;
            state.openedCards = [];
            state.wrongCount = 0;
            state.status = "playing";
        },
    },
});


export const { openCard, closeCards, markMatched, resetGame } = gameSlice.actions;
export default gameSlice.reducer;