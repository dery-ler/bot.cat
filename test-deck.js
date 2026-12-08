
const {
    rooms,
    createRoom,
    joinRoom,
    startGame
} = require("./room");

const { drawCard } = require("./turn");

console.log("=== TEST RECYCLE DECK ===");

createRoom("DECK01", "Pemain1");
joinRoom("DECK01", "Pemain2");
startGame("DECK01", "Pemain1");

const room = rooms.get("DECK01");

// Kosongkan dek
room.deck = [];

// Siapkan kartu buangan
room.discardPile = [
    { color: "merah", value: "2", type: "number" },
    { color: "biru", value: "5", type: "number" },
    { color: "hijau", value: "7", type: "number" }
];

console.log("Dek sebelum:", room.deck.length);
console.log("Kartu buangan sebelum:", room.discardPile.length);

// Pemain pertama mengambil kartu
console.log(
    "Hasil:",
    drawCard("DECK01", "Pemain1")
);

console.log("Dek sesudah:", room.deck.length);
console.log("Kartu buangan sesudah:", room.discardPile.length);
console.log("Kartu Pemain1:", room.players[0].hand.length);
console.log(
    "Kartu teratas tetap:",
    room.discardPile[room.discardPile.length - 1]
);
