const {
    createRoom,
    joinRoom,
    startGame,
    rooms
} = require("./room");

const {
    getGameStatus,
    getPlayerHand
} = require("./status");

console.log("=== TEST GAME STATUS ===");

createRoom("STATUS01", "Pemain1");
joinRoom("STATUS01", "Pemain2");
joinRoom("STATUS01", "Pemain3");

startGame("STATUS01", "Pemain1");

const room = rooms.get("STATUS01");

// Simulasi giliran pemain kedua
room.currentPlayer = 1;

// Atur kartu khusus untuk pengujian
room.players[0].hand = [
    { color: "merah", value: "5", type: "number" },
    { color: "hitam", value: "Wild", type: "wild" }
];

room.players[1].hand = [
    { color: "biru", value: "7", type: "number" },
    { color: "hitam", value: "Wild Draw Four", type: "wild" }
];

console.log("\n=== STATUS GRUP ===");
console.log(getGameStatus("STATUS01"));

console.log("\n=== KARTU PEMAIN 1 ===");
console.log(getPlayerHand("STATUS01", "Pemain1"));

console.log("\n=== KARTU PEMAIN 2 ===");
console.log(getPlayerHand("STATUS01", "Pemain2"));

console.log("\n=== BUKAN ANGGOTA ===");
console.log(getPlayerHand("STATUS01", "OrangAsing"));
