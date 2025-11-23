const Piece = require('./Piece');

class Game {
    constructor(id) {
        this.id = id;
        this.players = [];
        this.board = this.initializeBoard();
        this.turn = 0; // 0: Red, 1: Green, 2: Yellow, 3: Black
        this.colors = ['red', 'green', 'yellow', 'black'];
        this.status = 'waiting';
        this.winner = null;
    }

    initializeBoard() {
        const board = Array(8).fill(null).map(() => Array(8).fill(null));

        // Helper to place pieces
        const place = (r, c, type, color) => {
            board[r][c] = new Piece(type, color);
        };

        // Red (Bottom Left)
        place(7, 0, 'elephant', 'red');
        place(7, 1, 'horse', 'red');
        place(7, 2, 'ship', 'red');
        place(7, 3, 'king', 'red');
        place(6, 0, 'pawn', 'red');
        place(6, 1, 'pawn', 'red');
        place(6, 2, 'pawn', 'red');
        place(6, 3, 'pawn', 'red');

        // Green (Bottom Right)
        place(7, 7, 'elephant', 'green');
        place(6, 7, 'horse', 'green');
        place(5, 7, 'ship', 'green');
        place(4, 7, 'king', 'green');
        place(7, 6, 'pawn', 'green');
        place(6, 6, 'pawn', 'green');
        place(5, 6, 'pawn', 'green');
        place(4, 6, 'pawn', 'green');

        // Yellow (Top Right)
        place(0, 7, 'elephant', 'yellow');
        place(0, 6, 'horse', 'yellow');
        place(0, 5, 'ship', 'yellow');
        place(0, 4, 'king', 'yellow');
        place(1, 7, 'pawn', 'yellow');
        place(1, 6, 'pawn', 'yellow');
        place(1, 5, 'pawn', 'yellow');
        place(1, 4, 'pawn', 'yellow');

        // Black (Top Left)
        place(0, 0, 'elephant', 'black');
        place(1, 0, 'horse', 'black');
        place(2, 0, 'ship', 'black');
        place(3, 0, 'king', 'black');
        place(0, 1, 'pawn', 'black');
        place(1, 1, 'pawn', 'black');
        place(2, 1, 'pawn', 'black');
        place(3, 1, 'pawn', 'black');

        return board;
    }

    addPlayer(player) {
        if (this.players.length < 4) {
            this.players.push(player);
            if (this.players.length === 4) {
                this.status = 'playing';
            }
            return true;
        }
        return false;
    }

    isValidMove(fromR, fromC, toR, toC, playerColor) {
        if (this.status !== 'playing') return false;
        if (this.colors[this.turn] !== playerColor) return false;

        // Bounds check
        if (toR < 0 || toR > 7 || toC < 0 || toC > 7) return false;

        const piece = this.board[fromR][fromC];
        if (!piece || piece.color !== playerColor) return false;

        const target = this.board[toR][toC];
        if (target && target.color === playerColor) return false; // Can't capture own piece

        const dr = toR - fromR;
        const dc = toC - fromC;
        const absDr = Math.abs(dr);
        const absDc = Math.abs(dc);

        switch (piece.type) {
            case 'king':
                return absDr <= 1 && absDc <= 1;
            case 'elephant': // Rook-like
                if (dr !== 0 && dc !== 0) return false;
                return this.isPathClear(fromR, fromC, toR, toC);
            case 'horse': // Knight-like
                return (absDr === 2 && absDc === 1) || (absDr === 1 && absDc === 2);
            case 'ship': // Bishop-like but jumps 2 squares
                return absDr === 2 && absDc === 2;
            case 'pawn':
                // Pawns move forward based on their color's orientation
                // Red: Up (-1, 0), Capture Diag Up (-1, +/-1)
                // Green: Left (0, -1), Capture Diag Left (+/-1, -1)
                // Yellow: Down (+1, 0), Capture Diag Down (+1, +/-1)
                // Black: Right (0, +1), Capture Diag Right (+/-1, +1)
                return this.isValidPawnMove(fromR, fromC, toR, toC, playerColor, target);
            default:
                return false;
        }
    }

    isPathClear(r1, c1, r2, c2) {
        const dr = Math.sign(r2 - r1);
        const dc = Math.sign(c2 - c1);
        let r = r1 + dr;
        let c = c1 + dc;
        while (r !== r2 || c !== c2) {
            if (this.board[r][c]) return false;
            r += dr;
            c += dc;
        }
        return true;
    }

    isValidPawnMove(r1, c1, r2, c2, color, target) {
        const dr = r2 - r1;
        const dc = c2 - c1;

        // Movement directions for each color
        // Red (Bottom): Moves Up (-1, 0)
        // Green (Right): Moves Left (0, -1)
        // Yellow (Top): Moves Down (+1, 0)
        // Black (Left): Moves Right (0, +1)

        if (color === 'red') {
            if (dr === -1 && dc === 0 && !target) return true; // Move
            if (dr === -1 && Math.abs(dc) === 1 && target) return true; // Capture
        } else if (color === 'green') {
            if (dr === 0 && dc === -1 && !target) return true;
            if (Math.abs(dr) === 1 && dc === -1 && target) return true;
        } else if (color === 'yellow') {
            if (dr === 1 && dc === 0 && !target) return true;
            if (dr === 1 && Math.abs(dc) === 1 && target) return true;
        } else if (color === 'black') {
            if (dr === 0 && dc === 1 && !target) return true;
            if (Math.abs(dr) === 1 && dc === 1 && target) return true;
        }
        return false;
    }

    makeMove(fromR, fromC, toR, toC, playerColor) {
        if (this.isValidMove(fromR, fromC, toR, toC, playerColor)) {
            this.board[toR][toC] = this.board[fromR][fromC];
            this.board[fromR][fromC] = null;
            this.turn = (this.turn + 1) % 4;

            // Check if next player is a bot
            this.checkBotTurn();

            return true;
        }
        return false;
    }

    checkBotTurn() {
        const nextPlayerColor = this.colors[this.turn];
        const nextPlayer = this.players.find(p => p.color === nextPlayerColor);

        if (nextPlayer && nextPlayer.isBot) {
            setTimeout(() => {
                const move = nextPlayer.makeMove();
                if (move) {
                    this.makeMove(move.fromR, move.fromC, move.toR, move.toC, nextPlayer.color);
                    // We need to emit the update, but Game class doesn't have io access directly.
                    // We'll handle this by returning the move result or using a callback if we refactor.
                    // For now, let's assume the server loop or the caller handles the update.
                    // Actually, since this is recursive, we need a way to notify the server.
                    if (this.onMove) this.onMove(this);
                } else {
                    // Bot has no moves, skip turn? Or stalemate?
                    // For now, skip turn
                    this.turn = (this.turn + 1) % 4;
                    this.checkBotTurn();
                    if (this.onMove) this.onMove(this);
                }
            }, 1000); // Delay for realism
        }
    }

    // Setter for the callback
    setOnMoveCallback(cb) {
        this.onMove = cb;
    }
}

module.exports = Game;
