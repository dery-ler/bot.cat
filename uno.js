
const COLORS = ["merah", "kuning", "hijau", "biru"];

// Membuat 108 kartu UNO
function createDeck() {
    const deck = [];

    for (const color of COLORS) {
        deck.push({
            color,
            value: "0",
            type: "number"
        });

        for (let number = 1; number <= 9; number++) {
            for (let i = 0; i < 2; i++) {
                deck.push({
                    color,
                    value: String(number),
                    type: "number"
                });
            }
        }

        for (let i = 0; i < 2; i++) {
            deck.push({
                color,
                value: "Skip",
                type: "action"
            });

            deck.push({
                color,
                value: "Reverse",
                type: "action"
            });

            deck.push({
                color,
                value: "Draw Two",
                type: "action"
            });
        }
    }

    for (let i = 0; i < 4; i++) {
        deck.push({
            color: "wild",
            value: "Wild",
            type: "wild"
        });

        deck.push({
            color: "wild",
            value: "Wild Draw Four",
            type: "wild"
        });
    }

    return deck;
}

// Mengacak kartu
function shuffleDeck(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    return deck;
}

module.exports = {
    createDeck,
    shuffleDeck
};