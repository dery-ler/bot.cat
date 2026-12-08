const {
    createRoom,
    joinRoom,
    startGame,
    rooms
} = require("./room");

const { playCardByNumber } = require("./turn");

console.log("=== TEST WILD CARD ===");

createRoom("WILD01", "Pemain1");
joinRoom("WILD01", "Pemain2");
startGame("WILD01", "Pemain1");

const room = rooms.get("WILD01");

room.currentPlayer = 0;
room.currentColor = "merah";

room.discardPile = [
    { color: "merah", value: "5", type: "number" }
];

room.players[0].hand = [
    { color: "wild", value: "Wild", type: "wild" },
    { color: "biru", value: "3", type: "number" }
];

// Tes tanpa memilih warna
console.log(
    "\nTanpa warna:",
    playCardByNumber("WILD01", "Pemain1", 1)
);

// Tes dengan warna tidak valid
console.log(
    "Warna salah:",
    playCardByNumber("WILD01", "Pemain1", 1, "ungu")
);

// Tes dengan warna valid
console.log(
    "Pilih biru:",
    playCardByNumber("WILD01", "Pemain1", 1, "biru")
);

console.log("Warna aktif:", room.currentColor);
console.log("Sisa kartu:", room.players[0].hand.length);
