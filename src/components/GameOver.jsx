import gameoverSrc from "../images/gameover.png";

export default function GameOver({ score, onRestart }) {
    return (
        <div className="gameover-overlay">
            <div className="gameover-card">
                <img
                    className="gameover-img"
                    src={gameoverSrc}
                    alt="Game Over"
                />
                <p className="gameover-score">Final Score: {score}</p>
                <button className="gameover-btn" onClick={onRestart}>
                    Restart
                </button>
            </div>
        </div>
    );
}
