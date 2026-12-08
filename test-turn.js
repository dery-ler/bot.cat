
const {
    rooms,
    createRoom,
    joinRoom,
    startGame
} = require("./room");

const {
    getCurrentPlayer,
    canPlay,
    playCard,
    drawCard
} = require("./turn");

console.log("=== TEST UNO TURN ===");

createRoom("UNO02", "Pemain1");
joinRoom("UNO02", "Pemain2");
joinRoom("UNO02", "Pemain3");
startGame("UNO02", "Pemain1");

const room = rooms.get("UNO02");

console.log("\n=== TES GILIRAN ===");

console.log(
    "Giliran pertama:",
    getCurrentPlayer(room).id
);

room.discardPile = [
    { color: "merah", value: "5", type: "number" }
];

room.currentColor = "merah";

room.players[0].hand = [
    { color: "merah", value: "2", type: "number" }
];

room.players[1].hand = [
    { color: "biru", value: "5", type: "number" }
];

console.log("\n=== TES KECOCOKAN KARTU ===");

console.log(
    "Kartu merah 2:",
    canPlay(room.players[0].hand[0], room)
);

console.log(
    "Kartu biru 5:",
    canPlay(room.players[1].hand[0], room)
);

console.log(
    "Kartu biru 2:",
    canPlay(
        { color: "biru", value: "2", type: "number" },
        room
    )
);

console.log("\n=== TES SALAH GILIRAN ===");

console.log(
    "Pemain2 mencoba main:",
    playCard("UNO02", "Pemain2", 0)
);

console.log(
    "Kartu Pemain2 tersisa:",
    room.players[1].hand.length
);

console.log("\n=== TES GILIRAN YANG BENAR ===");

console.log(
    "Pemain1 mencoba main:",
    playCard("UNO02", "Pemain1", 0)
);

console.log(
    "Giliran berikutnya:",
    getCurrentPlayer(room).id
);

console.log("\n=== TES AMBIL KARTU ===");

console.log(
    "Pemain2 mengambil kartu:",
    drawCard("UNO02", "Pemain2")
);

console.log(
    "Giliran setelah mengambil:",
    getCurrentPlayer(room).id
);
