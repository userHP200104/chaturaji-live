const Player = require('./Player');

class Bot extends Player {
    constructor(id, color, game) {
        super(id, `Bot ${color}`, color);
        this.game = game;
        this.isBot = true;
    }

    makeMove() {
        // Simple greedy bot:
        // 1. Try to capture a piece
        // 2. Random valid move

        const moves = this.getAllValidMoves();
        if (moves.length === 0) return null;

        // Prioritize captures
        const captures = moves.filter(m => this.game.board[m.toR][m.toC] !== null);

        if (captures.length > 0) {
            // Pick random capture
            return captures[Math.floor(Math.random() * captures.length)];
        }

        // Pick random move
        return moves[Math.floor(Math.random() * moves.length)];
    }

    getAllValidMoves() {
        const moves = [];
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const piece = this.game.board[r][c];
                if (piece && piece.color === this.color) {
                    for (let tr = 0; tr < 8; tr++) {
                        for (let tc = 0; tc < 8; tc++) {
                            if (this.game.isValidMove(r, c, tr, tc, this.color)) {
                                moves.push({ fromR: r, fromC: c, toR: tr, toC: tc });
                            }
                        }
                    }
                }
            }
        }
        return moves;
    }
}

module.exports = Bot;
