const { rooms, createRoom, joinRoom, startGame } = require("./room");
const { playCard, clearUnoTimers } = require("./turn");

const roomId = "test-uno-wild-four";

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

console.log("=== TES TIMER UNO +4 ===");

console.log(
  "Hasil:",
  playCard(roomId, "Pemain1", 0, "hijau")
);

console.log(
  "Jumlah kartu Pemain1:",
  room.players[0].hand.length
);

console.log(
  "Timer UNO aktif:",
  Boolean(room.pendingUno?.Pemain1)
);

clearUnoTimers(room);