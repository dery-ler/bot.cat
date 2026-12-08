const { handleUnoCommand } = require("../handlers/unoHandler");
const { rooms } = require("./room");

const roomId = "grup-challenge";

console.log("=== TEST HANDLER CHALLENGE ===");

// 1. Membuat ruang
console.log("\n1. HOST MEMBUAT RUANG");
console.log(handleUnoCommand(roomId, "Pemain1", "!uno buat"));

// 2. Pemain bergabung
console.log("\n2. PEMAIN BERGABUNG");
console.log(handleUnoCommand(roomId, "Pemain2", "!uno gabung"));

// 3. Memulai permainan
console.log("\n3. MEMULAI PERMAINAN");
console.log(handleUnoCommand(roomId, "Pemain1", "!uno mulai"));

// 4. Simulasi Wild Draw Four
const room = rooms.get(roomId);

room.pendingWildDrawFour = {
    playerId: "Pemain1",
    targetPlayerId: "Pemain2"
};

console.log("\n4. PEMAIN 2 MELAKUKAN CHALLENGE");
console.log(handleUnoCommand(roomId, "Pemain2", "!uno challenge"));