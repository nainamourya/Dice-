import styled from "styled-components";
import { useState } from "react";

const GamePlay = () => {
  const [diceNumber, setDiceNumber] = useState(1);

  // 🎲 Roll dice function
  const rollDice = () => {
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    setDiceNumber(randomNumber);
  };

  return (
    <Container>
      <Title>Roll the Dice 🎲</Title>
      <DiceImage
        src={`/images/dice${diceNumber}.png`}
        alt={`Dice ${diceNumber}`}
        onError={(e) => (e.target.style.display = "none")} // hides broken image (optional)
      />
      <Button onClick={rollDice}>Roll</Button>
    </Container>
  );
};

export default GamePlay;

// ✅ Styled Components
const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f8f9fa;
  gap: 30px;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #222;
  margin-bottom: 10px;
`;

const DiceImage = styled.img`
  width: 180px;
  height: 180px;
  transition: transform 0.2s ease;

  &:active {
    transform: rotate(20deg) scale(1.1);
  }
`;

const Button = styled.button`
  background-color: #000;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: #444;
    transform: scale(1.05);
  }
`;
