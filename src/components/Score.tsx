type ScoreProps = {
  score: number;
};

export default function Score({ score }: ScoreProps) {
  return (
    <div className="score">
      Puntaje: {score}
    </div>
  );
}