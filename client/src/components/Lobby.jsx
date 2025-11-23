import React, { useState } from 'react';

const Lobby = ({ onJoin, onCreate }) => {
    const [name, setName] = useState('');
    const [gameId, setGameId] = useState('');

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 p-4">
            <h1 className="text-5xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500">
                Chaturaji Live
            </h1>

            <div className="bg-slate-800 p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-700">
                <div className="mb-6">
                    <label className="block text-sm font-medium text-slate-400 mb-2">Your Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                        placeholder="Enter your name"
                    />
                </div>

                <button
                    onClick={() => onCreate(name)}
                    disabled={!name}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3 rounded-lg mb-4 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Create New Game
                </button>

                <div className="relative flex py-5 items-center">
                    <div className="flex-grow border-t border-slate-600"></div>
                    <span className="flex-shrink mx-4 text-slate-500">OR</span>
                    <div className="flex-grow border-t border-slate-600"></div>
                </div>

                <div className="flex gap-2">
                    <input
                        type="text"
                        value={gameId}
                        onChange={(e) => setGameId(e.target.value.toUpperCase())}
                        className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-amber-500 outline-none transition-all uppercase"
                        placeholder="GAME ID"
                    />
                    <button
                        onClick={() => onJoin(gameId, name)}
                        disabled={!name || !gameId}
                        className="bg-slate-600 hover:bg-slate-500 text-white font-bold px-6 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Join
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Lobby;
