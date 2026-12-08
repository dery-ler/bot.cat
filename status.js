
const { getCurrentPlayer } = require("./turn");

function getGameStatus(roomId) {
    const room = require("./room").rooms.get(roomId);

    if (!room || !room.started) {
        return "Permainan tidak tersedia!";
    }

    const currentPlayer = getCurrentPlayer(room);

    const topCard =
        room.discardPile[room.discardPile.length - 1];

    const players = room.players.map((player, index) => {
        return `${index + 1}. ${player.id} — ${player.hand.length} kartu`;
    });

    return [
        "🎴 UNO COMMUNITY",
        "",
        "STATUS: Permainan berlangsung",
        "",
        `🃏 Kartu teratas: ${topCard.color || "Wild"} ${topCard.value}`,
        `🎨 Warna aktif: ${room.currentColor || topCard.color || "Belum ditentukan"}`,
        "",
        "👥 PEMAIN",
        ...players,
        "",
        `➡️ Giliran: ${currentPlayer.id}`
    ].join("\n");
}

function getPlayerHand(roomId, playerId) {
    const { rooms } = require("./room");

    const room = rooms.get(roomId);

    if (!room || !room.started) {
        return "Permainan tidak tersedia!";
    }

    const player = room.players.find(
        p => p.id === playerId
    );

    if (!player) {
        return "Kamu bukan pemain dalam permainan ini!";
    }

    const cards = player.hand.map((card, index) => {
        if (card.type === "wild") {
            return `${index + 1}. 🌈 ${card.value}`;
        }

        const symbols = {
    merah: "🔴",
    kuning: "🟡",
    hijau: "🟢",
    biru: "🔵"
};

        return `${index + 1}. ${symbols[card.color]} ${card.color} ${card.value}`;
    });

    return [
        "🎴 KARTU KAMU",
        "",
        ...cards,
        "",
        "Pilih kartu yang ingin dimainkan."
    ].join("\n");
}

module.exports = {
    getGameStatus,
    getPlayerHand
};