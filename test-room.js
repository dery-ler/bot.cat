
const {
    rooms,
    createRoom,
    joinRoom,
    startGame
} = require("./room");

console.log("=== TEST UNO ROOM ===");

// Membuat ruang
console.log(createRoom("UNO01", "Pemain1"));

// Pemain kedua bergabung
console.log(joinRoom("UNO01", "Pemain2"));

// Pemain ketiga bergabung
console.log(joinRoom("UNO01", "Pemain3"));

// Memulai permainan
console.log(startGame("UNO01", "Pemain1"));

// Memeriksa pembagian kartu
const room = rooms.get("UNO01");

console.log("\n=== HASIL PERMAINAN ===");

console.log("Jumlah pemain:", room.players.length);

room.players.forEach((player, index) => {
    console.log(
        `Pemain ${index + 1}: ${player.hand.length} kartu`
    );
});

console.log("Kartu pertama:", room.discardPile[0]);
console.log("Sisa kartu di dek:", room.deck.length);
