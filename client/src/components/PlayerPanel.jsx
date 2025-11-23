import React from 'react';

const PlayerPanel = ({ player, isActive, position }) => {
    if (!player) return <div className="w-24 h-24 bg-transparent"></div>;

    const getBgColor = (color) => {
        switch (color) {
            case 'red': return 'bg-p-red';
            case 'green': return 'bg-p-green';
            case 'yellow': return 'bg-p-yellow';
            case 'black': return 'bg-p-black';
            default: return 'bg-gray-700';
        }
    };

    return (
        <div className={`
      flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300
      ${isActive ? 'scale-110 ring-4 ring-white shadow-lg' : 'opacity-70 scale-90'}
      ${getBgColor(player.color)} text-white w-24
    `}>
            <div className="text-xs font-bold uppercase tracking-wider mb-1">{player.name}</div>
            <div className="text-xl font-mono font-bold">
                {Math.floor(player.timeLeft / 60)}:{(player.timeLeft % 60).toString().padStart(2, '0')}
            </div>
            {isActive && <div className="mt-1 w-2 h-2 bg-white rounded-full animate-pulse"></div>}
        </div>
    );
};

export default PlayerPanel;
