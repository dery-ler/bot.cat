const { clearUnoTimers } = require("./timer");
const { shuffleDeck } = require("./uno");
const { rooms } = require("./room");

function getCurrentPlayer(room) {
    return room.players[room.currentPlayer];
}

// Memeriksa kecocokan kartu
function canPlay(card, room, player) {
    const topCard =
        room.discardPile[room.discardPile.length - 1];

    if (card.value === "Wild Draw Four") {
        return true;
    }

    if (card.type === "wild") {
        return true;
    }

    return (
        card.color === room.currentColor ||
        card.value === topCard.value
    );
}

// Mengembalikan kartu buangan ke dek
function recycleDeck(room) {
    if (room.deck.length > 0) return;
    if (room.discardPile.length <= 1) return;

    const topCard = room.discardPile.pop();

    room.deck = shuffleDeck(room.discardPile);
    room.discardPile = [topCard];
}

// Mengambil sejumlah kartu
function takeCards(room, amount) {
    const cards = [];

    for (let i = 0; i < amount; i++) {
        recycleDeck(room);

        if (room.deck.length === 0) break;

        cards.push(room.deck.pop());
    }

    return cards;
}

// Menghitung pemain berikutnya
function nextPlayer(room, steps = 1) {
    const total = room.players.length;

    room.currentPlayer =
        (room.currentPlayer +
            (room.direction * steps % total) +
            total) % total;
}


// Timer UNO 5 detik
function startUnoTimer(room, player) {
    if (!room.pendingUno) {
        room.pendingUno = {};
    }

    if (room.pendingUno[player.id]) {
        clearTimeout(room.pendingUno[player.id]);
    }

    console.log(
        `${player.id} wajib menekan UNO dalam 5 detik!`
    );

    room.pendingUno[player.id] = setTimeout(() => {
        if (!room.pendingUno?.[player.id]) return;

        delete room.pendingUno[player.id];

        if (!room.started) return;

        const penaltyCards = takeCards(room, 2);
        player.hand.push(...penaltyCards);

        console.log(`${player.id} terlambat menekan UNO!`);
        console.log(
            `${player.id} mendapat ${penaltyCards.length} kartu penalti.`
        );
    }, 5000);
}

// Tombol UNO
function callUno(roomId, playerId) {
    const room = rooms.get(roomId);

    if (!room || !room.started) {
        return "Permainan tidak tersedia!";
    }

    if (!room.pendingUno?.[playerId]) {
        return "Kamu tidak sedang memiliki kewajiban UNO!";
    }

    clearTimeout(room.pendingUno[playerId]);
    delete room.pendingUno[playerId];

    return "UNO berhasil! Kamu aman.";
}

// Menang dan membersihkan timer
function finishGame(room, playerId) {
    room.started = false;
    room.winner = playerId;
    room.pendingDrawFour = null;

    clearUnoTimers(room);

    return `${playerId} menang!`;
}

// Menerima penalti Wild Draw Four
function acceptWildDrawFour(roomId, playerId) {
    const room = rooms.get(roomId);
    const pending = room?.pendingDrawFour;

    if (!room || !room.started || !pending) {
        return "Tidak ada Challenge yang menunggu!";
    }

    if (pending.targetId !== playerId) {
        return "Ini bukan giliran kamu!";
    }

    const player = getCurrentPlayer(room);

    if (player.id !== playerId) {
        return "Giliran tidak valid!";
    }

    const cards = takeCards(room, 4);
    player.hand.push(...cards);

    room.pendingDrawFour = null;
    nextPlayer(room);

    const offender = room.players.find(
        p => p.id === pending.playerId
    );

    if (offender && offender.hand.length === 0) {
        return finishGame(room, offender.id);
    }

    return `Kamu mengambil ${cards.length} kartu. Giliran dilewati!`;
}

// Challenge Wild Draw Four
function challengeWildDrawFour(roomId, playerId) {
    const room = rooms.get(roomId);
    const pending = room?.pendingDrawFour;

    if (!room || !room.started || !pending) {
        return "Tidak ada Challenge yang menunggu!";
    }

    if (pending.targetId !== playerId) {
        return "Ini bukan giliran kamu!";
    }

    const challenger = getCurrentPlayer(room);

    if (challenger.id !== playerId) {
        return "Giliran tidak valid!";
    }

    const offender = room.players.find(
        p => p.id === pending.playerId
    );

    if (!offender) {
        return "Pemain yang mengeluarkan kartu tidak ditemukan!";
    }

    room.pendingDrawFour = null;

    // Challenge berhasil
    if (pending.playerHadActiveColor) {
        const cards = takeCards(room, 4);
        offender.hand.push(...cards);

        return `Challenge berhasil! ${offender.id} mengambil ${cards.length} kartu. Giliran kamu!`;
    }

    // Challenge gagal
    const cards = takeCards(room, 6);
    challenger.hand.push(...cards);

    if (offender.hand.length === 0) {
        return finishGame(room, offender.id);
    }

    nextPlayer(room);

    return `Challenge gagal! Kamu mengambil ${cards.length} kartu dan kehilangan giliran.`;
}

// Memainkan kartu
function playCard(roomId, playerId, cardIndex, chosenColor) {
    const room = rooms.get(roomId);

    if (!room || !room.started) {
        return "Permainan tidak tersedia!";
    }

    if (room.pendingDrawFour) {
        return "Selesaikan Challenge terlebih dahulu!";
    }

    const member = room.players.find(
    p => p.id === playerId
);

if (!member) {
    return "Kamu bukan pemain dalam permainan ini!";
}

const player = getCurrentPlayer(room);

if (player.id !== playerId) {
    return "Belum giliran kamu!";
}
  

    if (
        !Number.isInteger(cardIndex) ||
        cardIndex < 0 ||
        cardIndex >= player.hand.length
    ) {
        return "Pilihan kartu tidak valid!";
    }

    const card = player.hand[cardIndex];

    if (!canPlay(card, room, player)) {
        return "Kartu tidak cocok!";
    }

    if (card.type === "wild") {
        const colors = [
            "merah", "kuning", "hijau", "biru"
        ];

        if (!colors.includes(chosenColor)) {
            return "Pilih warna yang valid!";
        }
    }

    const previousColor = room.currentColor;

    const playerHadActiveColor = player.hand.some(
        (otherCard, index) =>
            index !== cardIndex &&
            otherCard.color === previousColor
    );

    player.hand.splice(cardIndex, 1);
    room.discardPile.push(card);

    room.currentColor =
        card.type === "wild" ? chosenColor : card.color;

    
    // Wild Draw Four menunggu Challenge
    if (card.value === "Wild Draw Four") {
        if (player.hand.length === 1) {
            startUnoTimer(room, player);
        }

        nextPlayer(room);

        const target = getCurrentPlayer(room);

        room.pendingDrawFour = {
            playerId: player.id,
            targetId: target.id,
            playerHadActiveColor
        };

        return `${player.id} memainkan Wild Draw Four! ${target.id} harus memilih Terima +4 atau Challenge.`;
    }

    if (player.hand.length === 0) {
        return finishGame(room, player.id);
    }

    if (player.hand.length === 1) {
        startUnoTimer(room, player);
    }

    const total = room.players.length;

    if (card.value === "Skip") {
        nextPlayer(room, 2);

    } else if (card.value === "Reverse") {
        if (total === 2) {
            return "Reverse! Giliran kamu lagi.";
        }

        room.direction *= -1;
        nextPlayer(room);

    } else if (card.value === "Draw Two") {
        nextPlayer(room);

        const next = getCurrentPlayer(room);
        const drawn = takeCards(room, 2);

        next.hand.push(...drawn);
        nextPlayer(room);

    } else {
        nextPlayer(room);
    }

    return "Kartu berhasil dimainkan!";
}

// Mengambil satu kartu
function drawCard(roomId, playerId) {
    const room = rooms.get(roomId);

    if (!room || !room.started) {
        return "Permainan tidak tersedia!";
    }

    if (room.pendingDrawFour) {
        return "Selesaikan Challenge terlebih dahulu!";
    }

    const member = room.players.find(
    p => p.id === playerId
);

if (!member) {
    return "Kamu bukan pemain dalam permainan ini!";
}

const player = getCurrentPlayer(room);

if (player.id !== playerId) {
    return "Belum giliran kamu!";
}
  

    recycleDeck(room);

    if (room.deck.length === 0) {
        return "Tidak ada kartu yang bisa diambil!";
    }

    const card = room.deck.pop();
    player.hand.push(card);

    nextPlayer(room);

    return "Berhasil mengambil kartu!";
}

// Memainkan kartu berdasarkan nomor
function playCardByNumber(
    roomId,
    playerId,
    cardNumber,
    chosenColor
) {
    if (!Number.isInteger(cardNumber) || cardNumber < 1) {
        return "Nomor kartu tidak valid!";
    }

    return playCard(
        roomId,
        playerId,
        cardNumber - 1,
        chosenColor
    );
}

module.exports = {
    getCurrentPlayer,
    canPlay,
    playCard,
    playCardByNumber,
    drawCard,
    callUno,
    acceptWildDrawFour,
    challengeWildDrawFour,
    clearUnoTimers,
    startUnoTimer
};