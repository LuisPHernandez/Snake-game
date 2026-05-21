import { useEffect, useState } from "react";
import Board from "./components/Board";
import Score from "./components/Score";
import "./App.css";

const BOARD_SIZE = 20;

type Position = {
  x: number;
  y: number;
};

const getRandomPosition = () => ({
  x: Math.floor(Math.random() * BOARD_SIZE),
  y: Math.floor(Math.random() * BOARD_SIZE),
});

function App() {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState(getRandomPosition());
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [lastDirection, setLastDirection] = useState({ x: 1, y: 0 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [speed, setSpeed] = useState(160);
  const [gameStarted, setGameStarted] = useState(false);
  const [level, setLevel] = useState(1);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowUp" && lastDirection.y !== 1) {
        setDirection({ x: 0, y: -1 });
      } else if (event.key === "ArrowDown" && lastDirection.y !== -1) {
        setDirection({ x: 0, y: 1 });
      } else if (event.key === "ArrowLeft" && lastDirection.x !== 1) {
        setDirection({ x: -1, y: 0 });
      } else if (event.key === "ArrowRight" && lastDirection.x !== -1) {
        setDirection({ x: 1, y: 0 });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lastDirection]);

  useEffect(() => {
    if (gameOver || !gameStarted) return;

    const gameLoop = setInterval(() => {
      moveSnake();
    }, speed);

    return () => clearInterval(gameLoop);
  }, [snake, direction, gameOver, speed, gameStarted]);

  const moveSnake = () => {
    const head = snake[0];

    const newHead = {
      x: head.x + direction.x,
      y: head.y + direction.y,
    };

    setLastDirection({ x: direction.x, y: direction.y });

    if (checkCollision(newHead)) {
      setGameOver(true);
      return;
    }

    const newSnake = [newHead, ...snake];

    if (newHead.x === food.x && newHead.y === food.y) {
      setScore(score + 1);
      setFood(getRandomPosition());

      if ((score + 1) % 5 === 0 && speed > 70) {
        setSpeed(speed - 15);
        setLevel(level + 1);
      }
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  };

  const checkCollision = (head: Position): Boolean => {
    const hitsWall =
      head.x < 0 ||
      head.x >= BOARD_SIZE ||
      head.y < 0 ||
      head.y >= BOARD_SIZE;

    const hitsItself = snake.some(
      (segment) => segment.x === head.x && segment.y === head.y
    );

    return hitsWall || hitsItself;
  };

  const startGame = () => {
    setGameStarted(true);
  };

  const restartGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(getRandomPosition());
    setDirection({ x: 1, y: 0 });
    setLastDirection({ x: 1, y: 0 });
    setScore(0);
    setSpeed(160);
    setGameOver(false);
    setGameStarted(true);
  };

  return (
    <main className="app">
      {!gameStarted ? (
        <section className="start-screen">
          <h1>Snake Game</h1>
          <p>Usa las flechas del teclado para mover la serpiente.</p>
          <p>Come la comida blanca para ganar puntos.</p>
          <button onClick={startGame}>Iniciar juego</button>
        </section>
      ): (
        <>
          <h1>Snake Game</h1>

          <h2>Nivel: {level}</h2>

          <Score score={score} />

          {gameOver && (
            <div className="game-over">
              <h2>Game Over</h2>
              <button onClick={restartGame}>Reiniciar</button>
            </div>
          )}

          <Board
            size={BOARD_SIZE}
            snake={snake}
            food={food}
          />

          <p className="instructions">
            Usa las flechas del teclado para mover la serpiente.
          </p>
        </>
      )}
    </main>
  );
}

export default App;