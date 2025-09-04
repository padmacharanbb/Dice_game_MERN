import React, { useState } from 'react'

const App = () => {
  const [score,setscore]= useState(0);
  const [dice,setDice]= useState(1);
  const rollDice =()=>{
    const roll = Math.floor(Math.random()*6)+1;
    setDice(roll)
    setscore(score+roll);
  }

  return (
    <div>
      <h1>Dice Game</h1>
      <p>You Rolled :{dice}</p>
      <p>Total Score :{score}</p>
      <button onClick={rollDice} type='btn btn-success'>Roll Dice</button>
    </div>
  )
}

export default App

