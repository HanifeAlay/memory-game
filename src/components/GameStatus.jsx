import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetGame } from "../redux/gameSlice";
import "../style/Game.css";

function GameStatus() {
  const dispatch = useDispatch();
  const status = useSelector((state) => state.game.status);
  const score = useSelector((state) => state.game.score);
  const wrongCount = useSelector((state) => state.game.wrongCount);
  const wrongLimit = useSelector((state) => state.game.wrongLimit);

  // oyun devam ediyorsa hiç gösterme
  if (status === "playing") return null;

  const isWon = status === "won";
  const title = isWon ? "🎉 Tebrikler! Başardın!" : "💥 Game Over";
  const subtitle = isWon
    ? `Skorun: ${score}`
    : `Yanlış hakkın bitti (${wrongCount}/${wrongLimit}) • Skor: ${score}`;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2 className="modal-title">{title}</h2>
        <p className="modal-subtitle">{subtitle}</p>

        <button className="modal-btn" onClick={() => dispatch(resetGame())}>
          Yeniden Oyna
        </button>
      </div>
    </div>
  );
}

export default GameStatus;