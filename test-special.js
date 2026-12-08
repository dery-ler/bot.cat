const {
    rooms,
    createRoom,
    joinRoom,
    startGame
} = require("./room");

const { playCard } = require("./turn");

// Menyiapkan ruang pengujian
function prepareTest(roomId, specialCard) {
    createRoom(roomId, "Pemain1");
    joinRoom(roomId, "Pemain2");
    joinRoom(roomId, "Pemain3");
    startGame(roomId, "Pemain1");

    const room = rooms.get(roomId);

    room.started = true;
    room.currentPlayer = 0;
    room.direction = 1;
    room.winner = null;

    room.discardPile = [
        {
            color: "merah",
            value: "5",
            type: "number"
        }
    ];

    room.currentColor = "merah";

    room.players[0].hand = [
        specialCard,
        {
            color: "biru",
            value: "9",
            type: "number"
        }
    ];

    room.deck = [
        { color: "kuning", value: "2", type: "number" },
        { color: "hijau", value: "7", type: "number" },
        { color: "biru", value: "3", type: "number" },
        { color: "merah", value: "8", type: "number" }
    ];

    return room;
}

// TEST SKIP
console.log("\n=== TEST SKIP ===");

let room = prepareTest("SKIP", {
    color: "merah",
    value: "Skip",
    type: "action"
});

console.log("Hasil:", playCard("SKIP", "Pemain1", 0));
console.log("Giliran:", room.players[room.currentPlayer].id);

// TEST REVERSE
console.log("\n=== TEST REVERSE ===");

room = prepareTest("REVERSE", {
    color: "merah",
    value: "Reverse",
    type: "action"
});

console.log("Hasil:", playCard("REVERSE", "Pemain1", 0));
console.log("Arah:", room.direction);
console.log("Giliran:", room.players[room.currentPlayer].id);

// TEST DRAW TWO
console.log("\n=== TEST DRAW TWO ===");

room = prepareTest("DRAW2", {
    color: "merah",
    value: "Draw Two",
    type: "action"
});

console.log("Hasil:", playCard("DRAW2", "Pemain1", 0));
console.log("Kartu Pemain2:", room.players[1].hand.length);
console.log("Giliran:", room.players[room.currentPlayer].id);

// TEST WILD
console.log("\n=== TEST WILD ===");

room = prepareTest("WILD", {
    color: "wild",
    value: "Wild",
    type: "wild"
});

console.log("Hasil:", playCard("WILD", "Pemain1", 0, "hijau"));
console.log("Warna aktif:", room.currentColor);
console.log("Giliran:", room.players[room.currentPlayer].id);

// TEST WILD DRAW FOUR
console.log("\n=== TEST WILD DRAW FOUR ===");

room = prepareTest("WILD4", {
    color: "wild",
    value: "Wild Draw Four",
    type: "wild"
});

console.log("Hasil:", playCard("WILD4", "Pemain1", 0, "biru"));
console.log("Kartu Pemain2:", room.players[1].hand.length);
console.log("Warna aktif:", room.currentColor);
console.log("Giliran:", room.players[room.currentPlayer].id);
