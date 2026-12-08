const { rooms, createRoom, joinRoom, startGame } = require("./room");
const { playCard, clearUnoTimers } = require("./turn");

const roomId = "test-uno-penalty";

createRoom(roomId, "Pemain1");
joinRoom(roomId, "Pemain2");
startGame(roomId, "Pemain1");

const room = rooms.get(roomId);

room.currentPlayer = 0;
room.currentColor = "merah";

room.players[0].hand = [
  { color: "hitam", value: "Wild Draw Four", type: "wild" },
  { color: "biru", value: "5", type: "number" }
];

room.players[1].hand = [
  { color: "kuning", value: "3", type: "number" }
];

room.discardPile = [
  { color: "merah", value: "3", type: "number" }
];

console.log("=== TES PENALTI UNO +4 ===");

console.log(playCard(roomId, "Pemain1", 0, "hijau"));

console.log("Kartu sebelum penalti:", room.players[0].hand.length);

setTimeout(() => {
  console.log("Kartu setelah 5 detik:", room.players[0].hand.length);
  clearUnoTimers(room);
}, 5500);