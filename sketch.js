const canvas = document.getElementById("chessBoard");
const ctx = canvas.getContext("2d");
const board = new Board();
const tileSize = canvas.width / board.size;

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    board.draw(ctx, tileSize);
}

canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / tileSize);
    const y = Math.floor((e.clientY - rect.top) / tileSize);
    board.handleClick(x, y, msg => {
        document.getElementById("info").textContent = msg;
    });
    render();
});

render();