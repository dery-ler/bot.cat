const {
    rooms,
    createRoom,
    joinRoom,
    startGame
} = require("./room");

const { playCard, drawCard } = require("./turn");

console.log("=== TEST PEMAIN LUAR ===");

createRoom("OUTSIDER01", "Pemain1");
joinRoom("OUTSIDER01", "Pemain2");
startGame("OUTSIDER01", "Pemain1");

const room = rooms.get("OUTSIDER01");

room.currentPlayer = 0;

console.log("\n=== TES MEMAINKAN KARTU ===");

console.log(
    "Orang asing:",
    playCard("OUTSIDER01", "OrangAsing", 0)
);

console.log("\n=== TES MENGAMBIL KARTU ===");

console.log(
    "Orang asing:",
    drawCard("OUTSIDER01", "OrangAsing")
);

console.log("\n=== TES JUMLAH KARTU ===");

console.log(
    "Jumlah kartu Pemain1:",
    room.players[0].hand.length
);

console.log(
    "Jumlah kartu Pemain2:",
    room.players[1].hand.length
);
