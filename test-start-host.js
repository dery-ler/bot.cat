const {
    rooms,
    createRoom,
    joinRoom,
    startGame
} = require("./room");

console.log("=== TEST START GAME HOST ===");

createRoom("HOST01", "Pemain1");
joinRoom("HOST01", "Pemain2");

console.log("\n=== PEMAIN BIASA MENCOBA ===");

console.log(
    "Pemain2:",
    startGame("HOST01", "Pemain2")
);

console.log(
    "Game aktif:",
    rooms.get("HOST01").started
);

console.log("\n=== HOST MENCOBA ===");

console.log(
    "Pemain1:",
    startGame("HOST01", "Pemain1")
);

console.log(
    "Game aktif:",
    rooms.get("HOST01").started
);