const {
    createRoom,
    joinRoom,
    leaveRoom,
    startGame,
    cancelRoom
} = require("../games/room");

const {
    getGameStatus,
    getPlayerHand
} = require("../games/status");

const {
    playCardByNumber,
    drawCard,
    challengeWildDrawFour,
    acceptWildDrawFour
} = require("../games/turn");

function handleUnoCommand(roomId, playerId, message) {
    const args = message.trim().split(/\s+/);

    if (args[0].toLowerCase() !== "!uno") {
        return "Perintah tidak dikenal!";
    }

    const command = (args[1] || "").toLowerCase();

    switch (command) {
        case "buat": {
            const result = createRoom(roomId, playerId);

            if (!result.success) {
                return result.message;
            }

            return result.message +
                "\nKetik !uno gabung untuk bergabung.";
        }

        case "gabung":
            return joinRoom(roomId, playerId);

        case "keluar":
            return leaveRoom(roomId, playerId);

        case "mulai": {
            const result = startGame(roomId, playerId);

            if (result !== "Permainan berhasil dimulai!") {
                return result;
            }

            return result + "\n\n" + getGameStatus(roomId);
        }

        case "status":
            return getGameStatus(roomId);

        case "kartu":
            return getPlayerHand(roomId, playerId);

                case "batal":
            return cancelRoom(roomId, playerId);

        case "main": {
            const cardNumber = Number(args[2]);
            const chosenColor = args[3];

            if (!args[2]) {
                return "Contoh: !uno main 3";
            }

            return playCardByNumber(
                roomId,
                playerId,
                cardNumber,
                chosenColor
            );
        }

        case "ambil":
            return drawCard(roomId, playerId);
        
case "challenge":
    return challengeWildDrawFour(roomId, playerId);

case "terima":
    return acceptWildDrawFour(roomId, playerId);
        
      default:
            return [
                "🎴 MENU UNO COMMUNITY",
                "",
                "!uno buat",
                "!uno gabung",
                "!uno keluar",
                "!uno mulai",
                "!uno main 3",
                "!uno ambil",
                "!uno status",
                "!uno kartu",
                "!uno batal"
            ].join("\n");
    }
}
module.exports = {
    handleUnoCommand
};
