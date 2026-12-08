const {
    rooms,
    createRoom,
    joinRoom,
    startGame,
    cancelRoom
} = require("./room");

console.log("=== TEST CANCEL ROOM ===");

// Membuat ruang
createRoom("CANCEL01", "Pemain1");
joinRoom("CANCEL01", "Pemain2");

console.log("\n=== PEMAIN BIASA MENCOBA BATALKAN ===");

console.log(
    "Pemain2:",
    cancelRoom("CANCEL01", "Pemain2")
);

console.log(
    "Ruang masih ada:",
    rooms.has("CANCEL01")
);

console.log("\n=== HOST MEMBATALKAN ===");

console.log(
    "Pemain1:",
    cancelRoom("CANCEL01", "Pemain1")
);

console.log(
    "Ruang masih ada:",
    rooms.has("CANCEL01")
);

console.log("\n=== MEMBATALKAN RUANG YANG TIDAK ADA ===");

console.log(
    cancelRoom("CANCEL01", "Pemain1")
);