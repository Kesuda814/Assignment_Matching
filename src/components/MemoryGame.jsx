import { useState } from "react";

// Create 20 cards: 2 of each number 1-10
const createCards = () => {
  const cards = [];
  for (let i = 1; i <= 10; i++) {
    cards.push({ id: i * 2 - 1, number: i, matched: false });
    cards.push({ id: i * 2, number: i, matched: false });
  }
  // Fisher-Yates shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
};

export default function MemoryGame() {
  const [cards, setCards] = useState(createCards);
  const [flipped, setFlipped] = useState([]);
  const [matchCount, setMatchCount] = useState(0);
  const [lives, setLives] = useState(10);
  const [clickCount, setClickCount] = useState(0);

  // Derive game state from current values
  const won = matchCount === 10;
  const lost = lives <= 0 && !won;
  const gameOver = won || lost;

  function handleCardClick(index) {
    if (gameOver || cards[index].matched || flipped.includes(index)) return;

    // If 2 cards already flipped (unmatched pair), flip them back and start fresh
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
        // Match found - keep cards revealed permanently
        setCards((prev) =>
          prev.map((card, idx) =>
            idx === first || idx === second ? { ...card, matched: true } : card
          )
        );
        setMatchCount((prev) => prev + 1);
        setFlipped([]);
      } else {
        // No match - reduce lives
        setLives((prev) => Math.max(0, prev - 1));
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
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
        padding: "20px",
      }}
    >
      {/* Header - Title centered at the top */}
      <h2 style={{ margin: "10px 0", fontSize: "28px", color: "#333" }}>
        Memory Matching
      </h2>

      {/* 5 x 4 grid of rounded rectangular cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "12px",
          maxWidth: "520px",
          margin: "0 auto",
        }}
      >
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || card.matched;
          const isMatched = card.matched;
          const isSelected = flipped.includes(index);
          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(index)}
              style={{
                height: "80px",
                borderRadius: "12px",
                border: isMatched
                  ? "3px solid #4caf50"
                  : isSelected
                  ? "3px solid #4a90d9"
                  : "2px solid #ccc",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "32px",
                fontWeight: "bold",
                cursor: "pointer",
                backgroundColor: "#ffffff",
                color: isFlipped ? "#333" : "transparent",
                boxShadow: isSelected || isMatched
                  ? "0 2px 8px rgba(0,0,0,0.15)"
                  : "inset 0 0 0 1px #e0e0e0",
                userSelect: "none",
                transition: "all 0.2s ease",
              }}
            >
              {isFlipped ? card.number : ""}
            </div>
          );
        })}
      </div>

      {/* Footer Status Bar with score counters */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "40px",
          marginTop: "20px",
          padding: "12px 20px",
          background: "#f0f0f0",
          borderRadius: "8px",
          maxWidth: "520px",
          margin: "20px auto 0",
          fontSize: "18px",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        <span>Match: {matchCount}</span>
        <span>Live: {lives}</span>
        {(won || lost) && (
          <span style={{ color: won ? "#4caf50" : "#e74c3c" }}>
            {won ? "You WIN" : "You LOSE"}
          </span>
        )}
      </div>

      {gameOver && (
        <button
          onClick={handleReset}
          style={{
            marginTop: "15px",
            padding: "10px 24px",
            fontSize: "16px",
            cursor: "pointer",
            borderRadius: "8px",
            border: "none",
            background: "#4a90d9",
            color: "#fff",
            fontWeight: "bold",
          }}
        >
          Play Again
        </button>
      )}
    </div>
  );
}