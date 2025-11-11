import styled from "styled-components";

const StartGame = ({ onStart }) => {
  return (
    <Container>
      <div className="image-container">
        <img src="/images/dice.png" alt="Dice" />
      </div>
      <div className="text-container">
        <h1>DICE GAME</h1>
        <Button onClick={onStart}>Start Game</Button>
      </div>
    </Container>
  );
};

export default StartGame;

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  gap: 40px;
  background-color: #f8f9fa;
  flex-wrap: wrap;

  img {
    width: 700px;
    height: auto;
  }

  h1 {
    font-size: 3rem;
    color: #333;
    margin-bottom: 20px;
  }
`;

const Button = styled.button`
  background-color: #000;
  color: #fff;
  padding: 12px 30px;
  border: none;
  border-radius: 8px;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: #444;
    transform: scale(1.05);
  }
`;
