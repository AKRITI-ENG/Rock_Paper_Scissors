import { useState } from 'react'

const choice = ["rock", "paper", "scissors"];
export default function App(){
  const [userMove, setUserMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [result, setResult] = useState("");
  const [rounds, setRounds] = useState(0);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [draws, setDraws] = useState(0);


  function getComputerMove() {
    const random = Math.floor(Math.random() * 3);
    return choice[random];
  }

  function getResult(computer,player){
    if (computer === player) {
      return "Draw"
    } else if ((computer === "rock" && player === "paper" ) || 
    (computer === "paper" && player === "scissors" ) || 
    (computer === "scissors" && player === "rock" )) {
      return "Win"
    } else {
      return "Lose"
    }
  }

  function handleClick(playerChoice) {
    const comp = getComputerMove();

    setUserMove(playerChoice);
    setComputerMove(comp);

    const res = getResult(comp, playerChoice);
    setResult(res);

    setRounds(prev => prev + 1);

    if (res === "Win") {
      setWins(prev => prev + 1);
    } else if (res === "Lose") {
      setLosses(prev => prev + 1);
    } else if (res === "Draw") {
      setDraws(prev => prev + 1);
    }

  }
  function resetGame() {
  setUserMove("");
  setComputerMove("");
  setResult("");
  setWins(0);
  setLosses(0);
  setDraws(0);
  setRounds(0);
  }



  return <div>
    <h1>Rock Paper Scissors</h1>
    <button onClick={() => handleClick("rock")}>🪨</button>
    <button onClick={() => handleClick("paper")}>📃</button>
    <button onClick={() => handleClick("scissors")}>✂️</button>

    <h2>Your Move: {userMove}</h2>
    <h2>Computer Move: {computerMove}</h2>
    <h2>Result: {result}</h2>

    <h3>Rounds: {rounds}</h3>
    <h3>Wins: {wins} | Losses: {losses} | Draws: {draws}</h3>
    
    <button onClick={resetGame}>Reset</button>
  </div>


  
}




