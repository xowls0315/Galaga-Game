import GameCanvas from "./components/GameCanvas";
import GameOver from "./components/GameOver";
import useSpaceShooter from "./hooks/useSpaceShooter";

import bgSrc from "./images/background.jpg";
import shipSrc from "./images/spaceship.png";
import bulletSrc from "./images/bullet.png";
import enemySrc from "./images/enemy.png";
import enemy2Src from "./images/enemy2.png";
import enemy3Src from "./images/enemy3.png";
import "./App.css";

function App() {
    const { canvasRef, score, gameOverUI, restart } = useSpaceShooter({
        imageSrcs: {
            bgSrc,
            shipSrc,
            bulletSrc,
            enemySrc,
            enemy2Src,
            enemy3Src,
        },
    });

    return (
        <section className="gamewrap">
            <GameCanvas ref={canvasRef} />
            {gameOverUI && <GameOver score={score} onRestart={restart} />}
        </section>
    );
}

export default App;
