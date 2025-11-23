import React from 'react';
import { motion } from 'framer-motion';

const GameBoard = ({ board, onSquareClick, selectedPiece, validMoves, myColor }) => {
    const getPieceSymbol = (type, color) => {
        const symbols = {
            king: '♔',
            elephant: '♖',
            horse: '♘',
            ship: '♗',
            pawn: '♙'
        };
        return symbols[type] || '';
    };

    const getPieceStyle = (color) => {
        switch (color) {
            case 'red': return 'text-p-red';
            case 'green': return 'text-p-green';
            case 'yellow': return 'text-p-yellow';
            case 'black': return 'text-p-black';
            default: return 'text-gray-500';
        }
    };

    const isHighlighted = (r, c) => {
        return validMoves.some(m => m.r === r && m.c === c);
    };

    return (
        <div className="grid grid-cols-8 gap-0.5 bg-board-dark p-1 rounded-lg shadow-2xl w-full max-w-md aspect-square">
            {board.map((row, r) => (
                row.map((piece, c) => {
                    const isDark = (r + c) % 2 === 1;
                    const highlighted = isHighlighted(r, c);
                    const isSelected = selectedPiece && selectedPiece.r === r && selectedPiece.c === c;

                    return (
                        <div
                            key={`${r}-${c}`}
                            onClick={() => onSquareClick(r, c)}
                            className={`
                relative flex items-center justify-center text-3xl cursor-pointer
                ${isDark ? 'bg-board-dark' : 'bg-board-light'}
                ${highlighted ? 'after:content-[""] after:absolute after:w-3 after:h-3 after:bg-blue-500/50 after:rounded-full' : ''}
                ${isSelected ? 'ring-2 ring-blue-500 inset-0 z-10' : ''}
                hover:opacity-90 transition-all
              `}
                        >
                            {piece && (
                                <motion.span
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className={`${getPieceStyle(piece.color)} font-bold drop-shadow-sm select-none`}
                                >
                                    {getPieceSymbol(piece.type)}
                                </motion.span>
                            )}
                        </div>
                    );
                })
            ))}
        </div>
    );
};

export default GameBoard;
