
const {
    rooms,
    createRoom,
    joinRoom,
    startGame
} = require("./room");

const { playCard, callUno } = require("./turn");

function setupTest(roomId) {
    createRoom(roomId, "Pemain1");
    joinRoom(roomId, "Pemain2");
    startGame(roomId, "Pemain1");

    const room = rooms.get(roomId);

    room.currentPlayer = 0;
    room.currentColor = "merah";

    room.discardPile = [
        { color: "merah", value: "5", type: "number" }
    ];

    room.players[0].hand = [
        { color: "merah", value: "8", type: "number" },
        { color: "biru", value: "3", type: "number" }
    ];

    return room;
}

// TEST UNO BERHASIL
console.log("\n=== TEST UNO BERHASIL ===");

let room = setupTest("UNO01");

console.log("Main kartu:", playCard("UNO01", "Pemain1", 0));
console.log("Tekan UNO:", callUno("UNO01", "Pemain1"));

// TEST UNO TERLAMBAT
console.log("\n=== TEST UNO TERLAMBAT ===");

room = setupTest("UNO02");

console.log("Main kartu:", playCard("UNO02", "Pemain1", 0));
console.log("Menunggu 6 detik...");

setTimeout(() => {
    console.log("Kartu Pemain1:", room.players[0].hand.length);
    console.log(
        "Status UNO:",
        room.pendingUno?.Pemain1 ? "Masih aktif" : "Sudah selesai"
    );
}, 6000);
