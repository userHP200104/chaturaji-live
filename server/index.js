const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const crypto = require('crypto');
const Game = require('./game/Game');
const Player = require('./game/Player');
const path = require('path');

const app = express();
app.use(cors());

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'public')));

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // Allow all for dev
        methods: ["GET", "POST"]
    }
});

// Handle React routing, return all requests to React app
app.get('*', (req, res) => {
    // Check if request is for API/Socket (optional, but good practice)
    if (req.url.startsWith('/socket.io/')) return;

    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;

// Store active games
const games = new Map();

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Set callback for bot moves
    const setupGameCallback = (game) => {
        game.setOnMoveCallback((updatedGame) => {
            io.to(updatedGame.id).emit('game_update', updatedGame);
        });
    };

    socket.on('create_game', ({ playerName }) => {
        const gameId = crypto.randomUUID().substring(0, 6).toUpperCase();
        const game = new Game(gameId);
        setupGameCallback(game); // Setup callback
        const player = new Player(socket.id, playerName, 'red'); // First player is Red

        game.addPlayer(player);
        games.set(gameId, game);

        socket.join(gameId);
        socket.emit('game_created', { gameId, playerId: socket.id, color: 'red' });
        io.to(gameId).emit('game_update', game);
    });

    socket.on('join_game', ({ gameId, playerName }) => {
        const game = games.get(gameId);
        if (!game) {
            socket.emit('error', 'Game not found');
            return;
        }

        if (game.players.length >= 4) {
            socket.emit('error', 'Game is full');
            return;
        }

        const colors = ['red', 'green', 'yellow', 'black'];
        const color = colors[game.players.length];
        const player = new Player(socket.id, playerName, color);

        if (game.addPlayer(player)) {
            socket.join(gameId);
            socket.emit('joined_game', { gameId, playerId: socket.id, color });
            io.to(gameId).emit('game_update', game);
        }
    });

    socket.on('add_bot', ({ gameId }) => {
        const game = games.get(gameId);
        if (!game) return;
        if (game.players.length >= 4) return;

        const colors = ['red', 'green', 'yellow', 'black'];
        const color = colors[game.players.length];
        const Bot = require('./game/Bot');
        const bot = new Bot(`bot-${Date.now()}`, color, game);

        if (game.addPlayer(bot)) {
            io.to(gameId).emit('game_update', game);

            // If game started and it's bot's turn (rare but possible if filling seats mid-game)
            if (game.status === 'playing' && game.colors[game.turn] === color) {
                game.checkBotTurn();
            }
        }
    });

    socket.on('make_move', ({ gameId, from, to, color }) => {
        const game = games.get(gameId);
        if (!game) return;

        if (game.makeMove(from.r, from.c, to.r, to.c, color)) {
            io.to(gameId).emit('game_update', game);
        } else {
            socket.emit('error', 'Invalid move');
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        // Handle reconnection logic later
    });
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
