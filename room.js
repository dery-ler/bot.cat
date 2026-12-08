const { clearUnoTimers } = require("./timer");
const { createDeck, shuffleDeck } = require("./uno");

// Menyimpan semua ruang permainan
const rooms = new Map();

// Membuat ruang permainan
function createRoom(roomId, hostId) {
    if (rooms.has(roomId)) {
        return {
            success: false,
            message: "Ruang sudah tersedia!"
        };
    }

    rooms.set(roomId, {
    id: roomId,
    host: hostId,
    players: [
        {
            id: hostId,
            hand: []
        }
    ],
    deck: [],
    discardPile: [],
    currentPlayer: 0,
      
    direction: 1,
    currentColor: null,

    started: false
});
    return {
        success: true,
        message: "Ruang berhasil dibuat!"
    };
}

// Pemain bergabung
function joinRoom(roomId, playerId) {
    const room = rooms.get(roomId);

    if (!room) {
        return "Ruang tidak ditemukan!";
    }

    if (room.started) {
        return "Permainan sudah dimulai!";
    }

    if (room.players.some(p => p.id === playerId)) {
        return "Kamu sudah bergabung!";
    }

    if (room.players.length >= 6) {
        return "Ruang sudah penuh!";
    }

    room.players.push({
        id: playerId,
        hand: []
    });

    return "Berhasil bergabung!";
}


// Pemain keluar dari ruang
function leaveRoom(roomId, playerId) {
    const room = rooms.get(roomId);

    if (!room) {
        return "Ruang tidak ditemukan!";
    }

    if (room.started) {
        return "Tidak bisa keluar saat permainan berlangsung!";
    }

    const playerIndex = room.players.findIndex(
        p => p.id === playerId
    );

    if (playerIndex === -1) {
        return "Kamu bukan anggota ruang ini!";
    }

    const isHost = room.host === playerId;

    room.players.splice(playerIndex, 1);

    // Jika tidak ada pemain tersisa
    if (room.players.length === 0) {
        rooms.delete(roomId);
        return "Ruang dihapus karena semua pemain keluar!";
    }

    // Jika host keluar, pindahkan kepemilikan
    if (isHost) {
        room.host = room.players[0].id;
        return `Host baru adalah ${room.host}!`;
    }

    return "Berhasil keluar dari ruang!";
}

// Memulai permainan
function startGame(roomId, playerId) {
    const room = rooms.get(roomId);

    if (!room) {
        return "Ruang tidak ditemukan!";
    }
  
if (room.host !== playerId) {
    return "Hanya host yang bisa memulai permainan!";
}
  
    if (room.started) {
        return "Permainan sudah dimulai!";
    }

    if (room.players.length < 2) {
        return "Minimal harus ada 2 pemain!";
    }

    room.deck = shuffleDeck(createDeck());

    // Membagikan 7 kartu per pemain
    for (const player of room.players) {
        player.hand = room.deck.splice(0, 7);
    }

    // Mencari kartu angka untuk kartu pertama
    let firstCardIndex = room.deck.findIndex(
        card => card.type === "number"
    );

    const firstCard = room.deck.splice(firstCardIndex, 1)[0];

room.discardPile.push(firstCard);
room.currentColor = firstCard.color;
room.started = true;

    return "Permainan berhasil dimulai!";
}
// Host membatalkan permainan
function cancelRoom(roomId, playerId) {
    const room = rooms.get(roomId);

    if (!room) {
        return "Ruang tidak ditemukan!";
    }

    if (room.host !== playerId) {
        return "Hanya host yang bisa membatalkan permainan!";
    }

    clearUnoTimers(room);
    rooms.delete(roomId);

    return "Permainan berhasil dibatalkan!";
}

// Ekspor fungsi
module.exports = {
    rooms,
    createRoom,
    joinRoom,
    leaveRoom,
    startGame,
    cancelRoom
};