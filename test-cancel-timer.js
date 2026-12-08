const {
    rooms,
    createRoom,
    joinRoom,
    startGame,
    cancelRoom
} = require("./room");

const { startUnoTimer } = require("./turn");

console.log("=== TEST CANCEL TIMER ===");

createRoom("TIMER01", "Pemain1");
joinRoom("TIMER01", "Pemain2");
startGame("TIMER01", "Pemain1");

const room = rooms.get("TIMER01");
const player = room.players[0];

// Simulasikan timer UNO
startUnoTimer(room, player);

console.log(
    "Timer sebelum batal:",
    Object.keys(room.pendingUno).length
);

// Host membatalkan permainan
console.log(
    "Pembatalan:",
    cancelRoom("TIMER01", "Pemain1")
);

console.log(
    "Timer setelah batal:",
    Object.keys(room.pendingUno).length
);

console.log(
    "Ruang masih ada:",
    rooms.has("TIMER01")
);