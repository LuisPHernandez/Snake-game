import Snake from "./Snake";
import Food from "./Food";

type Position = {
  x: number;
  y: number;
};

type BoardProps = {
  size: number;
  snake: Position[];
  food: Position;
};

export default function Board({ size, snake, food }: BoardProps) {
    const cells: Position[] = [];

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
        cells.push({ x, y });
        }
    }

    return (
        <
            section className="board"
            style={{
            gridTemplateColumns: `repeat(${size}, 1fr)`,
            gridTemplateRows: `repeat(${size}, 1fr)`,
            }}
        >
            {cells.map((cell) => {
                const isSnake = snake.some(
                (segment) => segment.x === cell.x && segment.y === cell.y
                );

                const isFood = food.x === cell.x && food.y === cell.y;

                return (
                <div key={`${cell.x}-${cell.y}`} className="cell">
                    {isSnake && <Snake />}
                    {isFood && <Food />}
                </div>
                );
            })}
        </section>
    );
}