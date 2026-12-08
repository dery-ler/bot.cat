const {
    createRoom,
    joinRoom,
    startGame,
    rooms
} = require("./room");

const { playCardByNumber } = require("./turn");

console.log("=== TEST PLAY CARD BY NUMBER ===");

createRoom("NUMBER01", "Pemain1");
joinRoom("NUMBER01", "Pemain2");
startGame("NUMBER01", "Pemain1");

const room = rooms.get("NUMBER01");

// Siapkan kartu untuk pengujian
room.currentPlayer = 0;
room.currentColor = "merah";

room.discardPile = [
    { color: "merah", value: "5", type: "number" }
];

room.players[0].hand = [
    { color: "biru", value: "2", type: "number" },
    { color: "merah", value: "8", type: "number" },
    { color: "hijau", value: "4", type: "number" }
];

console.log("Kartu sebelum:", room.players[0].hand.length);

// Memainkan kartu nomor 2
console.log(
    "Main kartu nomor 2:",
    playCardByNumber("NUMBER01", "Pemain1", 2)
);

console.log("Kartu sesudah:", room.players[0].hand.length);
console.log("Kartu teratas:", room.discardPile.at(-1));
