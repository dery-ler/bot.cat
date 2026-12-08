const {
    rooms,
    createRoom,
    joinRoom,
    startGame
} = require("./room");

const { playCard, drawCard } = require("./turn");

console.log("=== TEST GAME SELESAI ===");

createRoom("FINISHED01", "Pemain1");
joinRoom("FINISHED01", "Pemain2");
startGame("FINISHED01", "Pemain1");

const room = rooms.get("FINISHED01");

// Simulasikan Pemain1 sebagai pemenang
room.players[0].hand = [];
room.currentPlayer = 0;
room.started = false;
room.winner = "Pemain1";

console.log("\nPemenang:", room.winner);
console.log("Status game:", room.started);

console.log("\n=== TES MEMAINKAN KARTU ===");

console.log(
    playCard("FINISHED01", "Pemain1", 0)
);

console.log("\n=== TES MENGAMBIL KARTU ===");

console.log(
    drawCard("FINISHED01", "Pemain1")
);
