import styled from "styled-components";
import StartGame from "./components/StartGame";
import GamePlay from "./components/PlayGame/PlayGame";
import { useState } from "react";
function App() {
  const [isGameStart, setIsGameStart] = useState(false);
  const handleGameStart = () => {
    setIsGameStart(true);
  };
  return (
    <>{isGameStart ? <GamePlay /> : <StartGame onStart={handleGameStart} />}</>
  );
}
export default App;
const Button = styled.button``;
