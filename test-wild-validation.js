const {
    createRoom,
    joinRoom,
    startGame,
    rooms
} = require("./room");

const { playCardByNumber } = require("./turn");

console.log("=== TEST WILD DRAW FOUR VALIDATION ===");

function setup(roomId, hand) {
    createRoom(roomId, "Pemain1");
    joinRoom(roomId, "Pemain2");
    startGame(roomId, "Pemain1");

    const room = rooms.get(roomId);

    room.currentPlayer = 0;
    room.currentColor = "merah";

    room.discardPile = [
        { color: "merah", value: "5", type: "number" }
    ];

    room.players[0].hand = hand;

    return room;
}

// TEST 1: Masih memiliki kartu merah
let room = setup("VALID01", [
    { color: "wild", value: "Wild Draw Four", type: "wild" },
    { color: "merah", value: "8", type: "number" }
]);

console.log(
    "\nMasih punya kartu merah:",
    playCardByNumber("VALID01", "Pemain1", 1, "biru")
);

// TEST 2: Tidak memiliki kartu merah
room = setup("VALID02", [
    { color: "wild", value: "Wild Draw Four", type: "wild" },
    { color: "biru", value: "8", type: "number" }
]);

console.log(
    "Tidak punya kartu merah:",
    playCardByNumber("VALID02", "Pemain1", 1, "biru")
);
