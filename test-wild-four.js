const {
    createRoom,
    joinRoom,
    startGame,
    rooms
} = require("./room");

const { playCardByNumber } = require("./turn");

console.log("=== TEST WILD DRAW FOUR ===");

createRoom("WILD04", "Pemain1");
joinRoom("WILD04", "Pemain2");
joinRoom("WILD04", "Pemain3");

startGame("WILD04", "Pemain1");

const room = rooms.get("WILD04");

room.currentPlayer = 0;
room.currentColor = "merah";

room.discardPile = [
    { color: "merah", value: "5", type: "number" }
];

room.players[0].hand = [
    { color: "wild", value: "Wild Draw Four", type: "wild" },
    { color: "biru", value: "3", type: "number" }
];

const before = room.players[1].hand.length;

console.log(
    "Main Wild Draw Four:",
    playCardByNumber("WILD04", "Pemain1", 1, "hijau")
);

console.log("Warna aktif:", room.currentColor);
console.log("Kartu Pemain2 sebelum:", before);
console.log("Kartu Pemain2 sesudah:", room.players[1].hand.length);
console.log("Giliran berikutnya:", room.players[2].id);
