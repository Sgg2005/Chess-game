class Piece {
    constructor(type, color, x, y) {
        this.type = type; // 'K', 'Q', 'R', 'B', 'N', 'P'
        this.color = color; // 'white' or 'black'
        this.x = x;
        this.y = y;
        this.alive = true;
    }

    draw(ctx, tileSize) {
        // Draw a circle + letter for MVP
        ctx.save();
        ctx.beginPath();
        ctx.arc(
            this.x * tileSize + tileSize / 2,
            this.y * tileSize + tileSize / 2,
            tileSize * 0.4,
            0, Math.PI * 2
        );
        ctx.fillStyle = this.color === 'white' ? '#eee' : '#222';
        ctx.fill();
        ctx.strokeStyle = '#888';
        ctx.stroke();

        ctx.fillStyle = this.color === 'white' ? '#222' : '#eee';
        ctx.font = `${tileSize * 0.6}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(this.type, this.x * tileSize + tileSize / 2, this.y * tileSize + tileSize / 2);

        ctx.restore();
    }
}