import { useState, useEffect } from "react";

// Create 20 cards: 2 of each number 1-10
const createCards = () => {
  const cards = [];
  for (let i = 1; i <= 10; i++) {
    cards.push({ id: i * 2 - 1, number: i, matched: false });
    cards.push({ id: i * 2, number: i, matched: false });
  }
  // Shuffle the cards
  return cards.sort(() => Math.random() - 0.5);
};

export default function MemoryGame() {
  const [cards, setCards] = useState(createCards);
  const [flipped, setFlipped] = useState([]);
  const [matchCount, setMatchCount] = useState(0);
  const [lives, setLives] = useState(10);
  const [clickCount, setClickCount] = useState(0);

  // useEffect to detect and count how many times user clicked
  useEffect(() => {
    if (clickCount > 0) {
      // Click detected - log for tracking
      console.log(`User clicked ${clickCount} times`);
    }
  }, [clickCount]);

  // Derive game state from current values
  const won = matchCount === 10;
  const lost = lives <= 0;
  const gameOver = won || lost;

  function handleCardClick(index) {
    if (gameOver || cards[index].matched || flipped.includes(index)) return;

    // If 2 cards already flipped, hide them and start fresh
    if (flipped.length === 2) {
      setFlipped([index]);
      setClickCount((prev) => prev + 1);
      return;
    }

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);
    setClickCount((prev) => prev + 1);

    // Check for match when 2 cards are flipped
    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      const firstCard = cards[first];
      const secondCard = cards[second];

      if (firstCard.number === secondCard.number) {
        // Match found - keep cards revealed
        setCards((prev) =>
          prev.map((card, idx) =>
            idx === first || idx === second ? { ...card, matched: true } : card
          )
        );
        setMatchCount((prev) => prev + 1);
        setFlipped([]);
      } else {
        // No match - reduce lives
        setLives((prev) => prev - 1);
      }
    }
  }

  function handleReset() {
    setCards(createCards());
    setFlipped([]);
    setMatchCount(0);
    setLives(10);
    setClickCount(0);
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", textAlign: "center" }}>
      <h2>Memory Matching Game</h2>
      <div style={{ marginBottom: "20px" }}>
        <span style={{ marginRight: "20px", fontSize: "18px" }}>
          <strong>Match:</strong> {matchCount}
        </span>
        <span style={{ fontSize: "18px" }}>
          <strong>Live:</strong> {lives}
        </span>
      </div>

      {gameOver && (
        <div style={{ marginBottom: "20px", fontSize: "20px", fontWeight: "bold" }}>
          {won ? "🎉 You Win! 🎉" : "💀 You Lost! 💀"}
          <br />
          <button
            onClick={handleReset}
            style={{ marginTop: "10px", padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
          >
            Play Again
          </button>
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "10px",
          maxWidth: "600px",
          margin: "0 auto",
        }}
      >
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || card.matched;
          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(index)}
              style={{
                width: "100px",
                height: "100px",
                border: "2px solid #333",
                borderRadius: "8px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "32px",
                fontWeight: "bold",
                cursor: "pointer",
                backgroundColor: isFlipped ? "#fff" : "#4a90d9",
                color: isFlipped ? "#333" : "transparent",
                userSelect: "none",
                transition: "background-color 0.3s",
              }}
            >
              {isFlipped ? card.number : ""}
            </div>
          );
        })}
      </div>
    </div>
  );
}