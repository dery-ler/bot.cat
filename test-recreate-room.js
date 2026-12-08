const {
    rooms,
    createRoom,
    cancelRoom
} = require("./room");

console.log("=== TEST RECREATE ROOM ===");

console.log(
    "Buat pertama:",
    createRoom("ROOM01", "Pemain1").message
);

console.log(
    "Batalkan:",
    cancelRoom("ROOM01", "Pemain1")
);

console.log(
    "Buat ulang:",
    createRoom("ROOM01", "Pemain2").message
);

console.log(
    "Host baru:",
    rooms.get("ROOM01").host
);