const {
    rooms,
    createRoom,
    joinRoom,
    startGame,
    leaveRoom
} = require("./room");

console.log("=== TEST LEAVE ACTIVE GAME ===");

createRoom("ACTIVE01", "Pemain1");
joinRoom("ACTIVE01", "Pemain2");

startGame("ACTIVE01", "Pemain1");

const room = rooms.get("ACTIVE01");

console.log("\nStatus game:", room.started);

console.log("\n=== PEMAIN MENCOBA KELUAR ===");

console.log(
    "Pemain1:",
    leaveRoom("ACTIVE01", "Pemain1")
);

console.log(
    "Pemain2:",
    leaveRoom("ACTIVE01", "Pemain2")
);

console.log("\n=== KONDISI RUANG ===");

console.log("Jumlah pemain:", room.players.length);
console.log("Host:", room.host);
console.log("Game aktif:", room.started);
