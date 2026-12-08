
const {
    rooms,
    createRoom,
    joinRoom,
    startGame
} = require("./room");

const {
    playCard,
    challengeWildDrawFour
} = require("./turn");

const roomId = "test-challenge-win";

createRoom(roomId, "Pemain1");
joinRoom(roomId, "Pemain2");
startGame(roomId, "Pemain1");

const room = rooms.get(roomId);

room.currentPlayer = 0;
room.currentColor = "merah";

room.players[0].hand = [
    {
        color: "hitam",
        value: "Wild Draw Four",
        type: "wild"
    }
];

room.players[1].hand = [
    {
        color: "biru",
        value: "5",
        type: "number"
    }
];

room.discardPile = [
    {
        color: "merah",
        value: "3",
        type: "number"
    }
];

console.log("=== TES MENANG DENGAN +4 ===");

console.log(
    "Main kartu terakhir:",
    playCard(roomId, "Pemain1", 0, "hijau")
);

console.log("Status sebelum Challenge:", room.started);
console.log("Pemenang sementara:", room.winner || "Belum ada");

console.log(
    "Challenge:",
    challengeWildDrawFour(roomId, "Pemain2")
);

console.log("Status sesudah Challenge:", room.started);
console.log("Pemenang akhir:", room.winner || "Belum ada");
console.log("Kartu Pemain1:", room.players[0].hand.length);
