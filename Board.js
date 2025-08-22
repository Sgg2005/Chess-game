class Board {
    constructor() {
        this.size = 8;
        this.pieces = [];
        this.selected = null;
        this.turn = 'white';
        this.setup();
    }

    setup() {
        // Place pieces for both sides
        const pieceOrder = ['R','N','B','Q','K','B','N','R'];
        // Pawns
        for (let i = 0; i < this.size; i++) {
            this.pieces.push(new Piece('P', 'white', i, 6));
            this.pieces.push(new Piece('P', 'black', i, 1));
        }
        // Major pieces
        for (let i = 0; i < this.size; i++) {
            this.pieces.push(new Piece(pieceOrder[i], 'white', i, 7));
            this.pieces.push(new Piece(pieceOrder[i], 'black', i, 0));
        }
    }

    draw(ctx, tileSize) {
        // Draw board
        for (let y = 0; y < this.size; y++) {
            for (let x = 0; x < this.size; x++) {
                ctx.fillStyle = (x + y) % 2 === 0 ? '#d2b48c' : '#8b5a2b';
                ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);

                // Highlight selected
                if (this.selected && this.selected.x === x && this.selected.y === y) {
                    ctx.save();
                    ctx.strokeStyle = '#1db954';
                    ctx.lineWidth = 4;
                    ctx.strokeRect(x * tileSize + 2, y * tileSize + 2, tileSize - 4, tileSize - 4);
                    ctx.restore();
                }
            }
        }

        // Draw pieces
        for (let piece of this.pieces) {
            if (piece.alive) piece.draw(ctx, tileSize);
        }
    }

    pieceAt(x, y) {
        return this.pieces.find(p => p.x === x && p.y === y && p.alive);
    }

    handleClick(x, y, updateInfo) {
        let piece = this.pieceAt(x, y);
        if (this.selected) {
            // Try to move selected piece
            if (this.selected.x === x && this.selected.y === y) {
                this.selected = null;
                updateInfo(`${this.turn.charAt(0).toUpperCase() + this.turn.slice(1)}'s turn`);
                return;
            }
            if (piece && piece.color === this.selected.color) {
                this.selected = piece;
                updateInfo(`${this.turn.charAt(0).toUpperCase() + this.turn.slice(1)}'s turn`);
                return;
            }
            if (this.isValidMove(this.selected, x, y)) {
                if (piece && piece.color !== this.selected.color) {
                    piece.alive = false;
                }
                this.selected.x = x;
                this.selected.y = y;
                this.turn = this.turn === 'white' ? 'black' : 'white';
                updateInfo(`${this.turn.charAt(0).toUpperCase() + this.turn.slice(1)}'s turn`);
                this.selected = null;
            }
        } else {
            if (piece && piece.color === this.turn) {
                this.selected = piece;
                updateInfo(`Select a destination for ${piece.color} ${piece.type}`);
            }
        }
    }

    isValidMove(piece, x, y) {
        // MVP: Only basic pawn, knight, rook, bishop, queen, king moves. No en passant, castling, or checks.
        const dx = x - piece.x;
        const dy = y - piece.y;
        const target = this.pieceAt(x, y);
        switch (piece.type) {
            case 'P':
                // Pawns move forward, capture diagonally
                let dir = piece.color === 'white' ? -1 : 1;
                if (dx === 0 && dy === dir && !target) return true;
                if (dx === 0 && dy === 2*dir && !target && ((piece.color === 'white' && piece.y === 6) || (piece.color === 'black' && piece.y === 1))) {
                    // double move from starting position
                    return !this.pieceAt(x, piece.y + dir);
                }
                if (Math.abs(dx) === 1 && dy === dir && target && target.color !== piece.color) return true;
                return false;
            case 'N':
                return (Math.abs(dx) === 2 && Math.abs(dy) === 1) || (Math.abs(dx) === 1 && Math.abs(dy) === 2);
            case 'B':
                if (Math.abs(dx) === Math.abs(dy)) {
                    return this.clearPath(piece.x, piece.y, x, y);
                }
                return false;
            case 'R':
                if (dx === 0 || dy === 0) {
                    return this.clearPath(piece.x, piece.y, x, y);
                }
                return false;
            case 'Q':
                if (dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy)) {
                    return this.clearPath(piece.x, piece.y, x, y);
                }
                return false;
            case 'K':
                return Math.abs(dx) <= 1 && Math.abs(dy) <= 1;
            default:
                return false;
        }
    }

    clearPath(x0, y0, x1, y1) {
        let dx = Math.sign(x1 - x0);
        let dy = Math.sign(y1 - y0);
        let x = x0 + dx, y = y0 + dy;
        while (x !== x1 || y !== y1) {
            if (this.pieceAt(x, y)) return false;
            x += dx;
            y += dy;
        }
        return true;
    }
}