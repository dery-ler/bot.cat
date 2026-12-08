const {
    rooms,
    createRoom,
    joinRoom,
    startGame
} = require("./room");

const {
    playCard,
    acceptWildDrawFour,
    challengeWildDrawFour
} = require("./turn");

function setupTest(playerHasRedCard) {
    const roomId = "test-challenge-" + playerHasRedCard;

    createRoom(roomId, "Pemain1");
    joinRoom(roomId, "Pemain2");
    startGame(roomId, "Pemain1");

    const room = rooms.get(roomId);

    // Atur kondisi kartu untuk pengujian
    room.currentPlayer = 0;
    room.currentColor = "merah";

    room.players[0].hand = [
        { color: "hitam", value: "Wild Draw Four", type: "wild" },
        ...(playerHasRedCard
            ? [{ color: "merah", value: "5", type: "number" }]
            : [{ color: "biru", value: "5", type: "number" }])
    ];

    room.players[1].hand = [
        { color: "biru", value: "2", type: "number" }
    ];

    room.discardPile = [
        { color: "merah", value: "3", type: "number" }
    ];

    return roomId;
}

console.log("=== CHALLENGE BERHASIL ===");

let roomId = setupTest(true);

console.log(
    "Main +4:",
    playCard(roomId, "Pemain1", 0, "hijau")
);

console.log(
    "Challenge:",
    challengeWildDrawFour(roomId, "Pemain2")
);

console.log(
    "Kartu Pemain1:",
    rooms.get(roomId).players[0].hand.length
);

console.log(
    "Giliran:",
    rooms.get(roomId).players[1].id
);

console.log("\n=== CHALLENGE GAGAL ===");

roomId = setupTest(false);

console.log(
    "Main +4:",
    playCard(roomId, "Pemain1", 0, "hijau")
);

console.log(
    "Challenge:",
    challengeWildDrawFour(roomId, "Pemain2")
);

console.log(
    "Kartu Pemain2:",
    rooms.get(roomId).players[1].hand.length
);

console.log(
    "Giliran:",
    rooms.get(roomId).players[0].id
);
console.log("\n=== TERIMA +4 ===");

roomId = setupTest(false);

console.log(
    "Main +4:",
    playCard(roomId, "Pemain1", 0, "hijau")
);

console.log(
    "Terima:",
    acceptWildDrawFour(roomId, "Pemain2")
);

console.log(
    "Kartu Pemain2:",
    rooms.get(roomId).players[1].hand.length
);

console.log(
    "Giliran:",
    rooms.get(roomId).players[0].id
);