import { useState } from "react";
import "./App.css";


export function MinesweeperTile() {
  
  function handleClick() {
    console.log("clicked");
  }
  
  return (
    <button
     className="minesweeper-tile"
     onClick={handleClick}
     >
     </button>
  )
}

let tile = 
{
  id: 0,
  status: 0,
  posX: 0,
  posY: 0,
  state: 0,
};
let board = new Array(10).fill(0).map((row) => new Array(10).fill(tile));

function App() {

  return (
    <div className="game-area">
      <div className="upper-bar">
        <div>But1</div>
        <div>But2</div>
        <div>But3</div>
      </div>
      <div className="board">
        {board.map((items, index) => {
          return (
            <div key={index} className="board-col">
              {items.map((subItems, sIndex) => {
                return <div key={sIndex} className="board-cell"><MinesweeperTile/></div>;
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
