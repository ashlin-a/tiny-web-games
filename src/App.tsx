import { useState } from 'react';
import './App.css';

function App() {
    return (
        <>
            <Board/>
        </>
    );
}

function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  function handleClick(i:number){
    const newSquares = squares.slice();
    if (xIsNext) {
        
        newSquares[i] = 'X'
    } else {

        newSquares[i] = 'O'
    }

    setSquares(newSquares)
    setXIsNext(!xIsNext);
  }
    return (
        <div className='p-20 grid grid-rows-3 w-2xl'>
            <div className='grid grid-cols-3'>
                <Square value={squares[0]} onSquareClick={()=>handleClick(0)}></Square>
                <Square value={squares[1]} onSquareClick={()=>handleClick(1)}></Square>
                <Square value={squares[2]} onSquareClick={()=>handleClick(2)}></Square>
            </div>
            <div className='grid grid-cols-3'>
                <Square value={squares[3]} onSquareClick={()=>handleClick(3)}></Square>
                <Square value={squares[4]} onSquareClick={()=>handleClick(4)}></Square>
                <Square value={squares[5]} onSquareClick={()=>handleClick(5)}></Square>
            </div>

            <div className='grid grid-cols-3'>
                <Square value={squares[6]} onSquareClick={()=>handleClick(6)}></Square>
                <Square value={squares[7]} onSquareClick={()=>handleClick(7)}></Square>
                <Square value={squares[8]} onSquareClick={()=>handleClick(8)}></Square>
            </div>
        </div>
    );
}

function Square({ value, onSquareClick }: { value: string, onSquareClick: ()=>void}) {

    return (
        <>
            <button className='border-2 text-5xl w-full aspect-square hover:bg-amber-200 p-2' onClick={onSquareClick}>{value || " "}</button>
        </>
    );
}

export default App;
