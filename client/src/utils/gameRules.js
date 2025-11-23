export const isValidMove = (board, from, to, color) => {
    const { r: fromR, c: fromC } = from;
    const { r: toR, c: toC } = to;

    // Bounds check
    if (toR < 0 || toR > 7 || toC < 0 || toC > 7) return false;

    const piece = board[fromR][fromC];
    if (!piece || piece.color !== color) return false;

    const target = board[toR][toC];
    if (target && target.color === color) return false; // Can't capture own piece

    const dr = toR - fromR;
    const dc = toC - fromC;
    const absDr = Math.abs(dr);
    const absDc = Math.abs(dc);

    switch (piece.type) {
        case 'king':
            return absDr <= 1 && absDc <= 1;
        case 'elephant': // Rook-like
            if (dr !== 0 && dc !== 0) return false;
            return isPathClear(board, fromR, fromC, toR, toC);
        case 'horse': // Knight-like
            return (absDr === 2 && absDc === 1) || (absDr === 1 && absDc === 2);
        case 'ship': // Bishop-like but jumps 2 squares
            return absDr === 2 && absDc === 2;
        case 'pawn':
            return isValidPawnMove(fromR, fromC, toR, toC, color, target);
        default:
            return false;
    }
};

const isPathClear = (board, r1, c1, r2, c2) => {
    const dr = Math.sign(r2 - r1);
    const dc = Math.sign(c2 - c1);
    let r = r1 + dr;
    let c = c1 + dc;
    while (r !== r2 || c !== c2) {
        if (board[r][c]) return false;
        r += dr;
        c += dc;
    }
    return true;
};

const isValidPawnMove = (r1, c1, r2, c2, color, target) => {
    const dr = r2 - r1;
    const dc = c2 - c1;

    if (color === 'red') {
        if (dr === -1 && dc === 0 && !target) return true;
        if (dr === -1 && Math.abs(dc) === 1 && target) return true;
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
};

export const getValidMoves = (board, piece, color) => {
    const moves = [];
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            if (isValidMove(board, { r: piece.r, c: piece.c }, { r, c }, color)) {
                moves.push({ r, c });
            }
        }
    }
    return moves;
};
