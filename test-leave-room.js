const {
    rooms,
    createRoom,
    joinRoom,
    leaveRoom
} = require("./room");

console.log("=== TEST LEAVE ROOM ===");

// Membuat ruang
createRoom("LEAVE01", "Pemain1");
joinRoom("LEAVE01", "Pemain2");
joinRoom("LEAVE01", "Pemain3");

const room = rooms.get("LEAVE01");

console.log("\n=== TES PEMAIN KELUAR ===");

console.log(leaveRoom("LEAVE01", "Pemain2"));
console.log(
    "Jumlah pemain:",
    room.players.length
);

console.log("\n=== TES HOST KELUAR ===");

console.log(leaveRoom("LEAVE01", "Pemain1"));
console.log("Host baru:", room.host);

console.log("\n=== TES SEMUA PEMAIN KELUAR ===");

console.log(leaveRoom("LEAVE01", "Pemain3"));
console.log(
    "Ruang masih ada:",
    rooms.has("LEAVE01")
);
