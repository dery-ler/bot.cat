const {
    createRoom,
    joinRoom,
    startGame,
    rooms
} = require("./room");

const { getPlayerHand } = require("./status");

console.log("=== TEST PLAYER HAND ===");

createRoom("HAND01", "Pemain1");
joinRoom("HAND01", "Pemain2");

startGame("HAND01", "Pemain1");

const room = rooms.get("HAND01");

console.log(getPlayerHand("HAND01", "Pemain1"));

console.log("\n=== TEST PRIVASI ===");
console.log(getPlayerHand("HAND01", "PemainTidakDikenal"));
