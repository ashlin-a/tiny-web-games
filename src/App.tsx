import { useState } from 'react';
import './App.css';

function App() {
    return (
        <>
            <Board />
        </>
    );
}

function Board() {
    const [squares, setSquares] = useState(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState(true);

    const winner = calculateWinner(squares)
    let status;

    if (winner){
        status = "Winner: " + winner
    } else{
        status = "Next Player: " + (xIsNext? 'X': 'O')
    }
    function handleClick(i: number) {
        if (squares[i] || calculateWinner(squares)) {
            return;
        }
        const newSquares = squares.slice();
        if (xIsNext) {
            newSquares[i] = 'X';
        } else {
            newSquares[i] = 'O';
        }

        setSquares(newSquares);
        setXIsNext(!xIsNext);
    }
    return (
        <>
            <div className='flex items-center justify-center flex-col p-20'>
                <h2 className='text-6xl mb-2 text-amber-50'>{status}</h2>
                <div className='p-20 bg-zinc-900 grid grid-rows-3 w-2xl '>
                    <div className='grid grid-cols-3 text-amber-50'>
                        <Square
                            value={squares[0]}
                            onSquareClick={() => handleClick(0)}
                        ></Square>
                        <Square
                            value={squares[1]}
                            onSquareClick={() => handleClick(1)}
                        ></Square>
                        <Square
                            value={squares[2]}
                            onSquareClick={() => handleClick(2)}
                        ></Square>
                    </div>
                    <div className='grid grid-cols-3 text-amber-50'>
                        <Square
                            value={squares[3]}
                            onSquareClick={() => handleClick(3)}
                        ></Square>
                        <Square
                            value={squares[4]}
                            onSquareClick={() => handleClick(4)}
                        ></Square>
                        <Square
                            value={squares[5]}
                            onSquareClick={() => handleClick(5)}
                        ></Square>
                    </div>

                    <div className='grid grid-cols-3 text-amber-50'>
                        <Square
                            value={squares[6]}
                            onSquareClick={() => handleClick(6)}
                        ></Square>
                        <Square
                            value={squares[7]}
                            onSquareClick={() => handleClick(7)}
                        ></Square>
                        <Square
                            value={squares[8]}
                            onSquareClick={() => handleClick(8)}
                        ></Square>
                    </div>
                </div>
            </div>
        </>
    );
}

function calculateWinner(squares: string[]) {
    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [2, 4, 6],
        [0, 4, 8],
    ];
    for (let i = 0; i < lines.length; i++) {
        const [a,b,c] = lines[i];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares [a]
        }
    }
    return null
}

function Square({
    value,
    onSquareClick,
}: {
    value: string;
    onSquareClick: () => void;
}) {
    return (
        <>
            <button
                className='border-2 text-8xl w-full font-extrabold aspect-square hover:bg-amber-200/50 p-2'
                onClick={onSquareClick}
            >
                {value || ' '}
            </button>
        </>
    );
}

export default App;
