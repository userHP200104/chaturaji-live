import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import GameBoard from './components/GameBoard';
import PlayerPanel from './components/PlayerPanel';
import Lobby from './components/Lobby';
import RulesModal from './components/RulesModal';
import SoundManager from './utils/SoundManager';
import { getValidMoves } from './utils/gameRules';

const socket = io('http://localhost:3000');

function App() {
    const [gameState, setGameState] = useState(null);
    const [playerInfo, setPlayerInfo] = useState(null); // { id, color, name }
    const [selectedPiece, setSelectedPiece] = useState(null);
    const [validMoves, setValidMoves] = useState([]);
    const [showRules, setShowRules] = useState(false);

    useEffect(() => {
        socket.on('game_created', (data) => {
            setPlayerInfo({ id: data.playerId, color: data.color });
            SoundManager.play('start');
        });

        socket.on('joined_game', (data) => {
            setPlayerInfo({ id: data.playerId, color: data.color });
            SoundManager.play('start');
        });

        socket.on('game_update', (game) => {
            // Check if a move happened (simple check: turn changed)
            if (gameState && gameState.turn !== game.turn) {
                // Determine if it was a capture or move (simplified)
                // Ideally server sends event type. For now, just play move sound.
                SoundManager.play('move');
            }

            setGameState(game);
            setSelectedPiece(null);
            setValidMoves([]);
        });

        socket.on('error', (msg) => {
            alert(msg);
        });

        return () => {
            socket.off('game_created');
            socket.off('joined_game');
            socket.off('game_update');
            socket.off('error');
        };
    }, [gameState]);

    const handleCreateGame = (name) => {
        socket.emit('create_game', { playerName: name });
    };

    const handleJoinGame = (gameId, name) => {
        socket.emit('join_game', { gameId, playerName: name });
    };

    const handleSquareClick = (r, c) => {
        if (!gameState || !playerInfo) return;
        if (gameState.turn !== ['red', 'green', 'yellow', 'black'].indexOf(playerInfo.color)) return;

        const piece = gameState.board[r][c];

        // If clicking a valid move target
        const move = validMoves.find(m => m.r === r && m.c === c);
        if (move) {
            socket.emit('make_move', {
                gameId: gameState.id,
                from: { r: selectedPiece.r, c: selectedPiece.c },
                to: { r, c },
                color: playerInfo.color
            });
            return;
        }

        // Select own piece
        if (piece && piece.color === playerInfo.color) {
            setSelectedPiece({ r, c });
            const moves = getValidMoves(gameState.board, { r, c, ...piece }, playerInfo.color);
            setValidMoves(moves);
        } else {
            setSelectedPiece(null);
            setValidMoves([]);
        }
    };

    if (!gameState) {
        return <Lobby onCreate={handleCreateGame} onJoin={handleJoinGame} />;
    }

    // Helper to get player by color
    const getPlayer = (color) => gameState.players.find(p => p.color === color);

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-3xl"></div>
            </div>

            <div className="mb-4 text-slate-400 text-sm z-10 flex items-center gap-4">
                <span>Game ID: <span className="font-mono text-white font-bold">{gameState.id}</span></span>
                <button
                    onClick={() => setShowRules(true)}
                    className="text-amber-500 hover:text-amber-400 underline text-xs uppercase font-bold tracking-wider"
                >
                    Rules
                </button>
            </div>

            {/* Top Players (Black, Yellow) */}
            <div className="flex justify-between w-full max-w-md mb-4 z-10">
                <PlayerPanel player={getPlayer('black')} isActive={gameState.turn === 3} />
                <PlayerPanel player={getPlayer('yellow')} isActive={gameState.turn === 2} />
            </div>

            <div className="z-10">
                <GameBoard
                    board={gameState.board}
                    onSquareClick={handleSquareClick}
                    selectedPiece={selectedPiece}
                    validMoves={validMoves}
                    myColor={playerInfo?.color}
                />
            </div>

            {/* Bottom Players (Red, Green) */}
            <div className="flex justify-between w-full max-w-md mt-4 z-10">
                <PlayerPanel player={getPlayer('red')} isActive={gameState.turn === 0} />
                <PlayerPanel player={getPlayer('green')} isActive={gameState.turn === 1} />
            </div>

            {gameState.status === 'waiting' && (
                <div className="mt-8 flex flex-col items-center gap-4 z-10">
                    <div className="bg-amber-500/10 text-amber-500 px-6 py-3 rounded-full animate-pulse">
                        Waiting for players... ({gameState.players.length}/4)
                    </div>
                    <button
                        onClick={() => socket.emit('add_bot', { gameId: gameState.id })}
                        className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all border border-slate-600"
                    >
                        + Add Bot
                    </button>
                </div>
            )}

            <RulesModal isOpen={showRules} onClose={() => setShowRules(false)} />
        </div>
    );
}

export default App;
