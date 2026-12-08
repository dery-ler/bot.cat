// Membersihkan semua timer UNO dalam ruang
function clearUnoTimers(room) {
    if (!room.pendingUno) return;

    for (const playerId in room.pendingUno) {
        clearTimeout(room.pendingUno[playerId]);
    }

    room.pendingUno = {};
}

module.exports = {
    clearUnoTimers
};