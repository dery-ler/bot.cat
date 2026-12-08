const {
    clearUnoTimers
} = require("./turn");

const room = {
    pendingUno: {
        Pemain1: setTimeout(() => {}, 10000),
        Pemain2: setTimeout(() => {}, 10000)
    }
};

console.log(
    "Timer sebelum:",
    Object.keys(room.pendingUno).length
);

clearUnoTimers(room);

console.log(
    "Timer sesudah:",
    Object.keys(room.pendingUno).length
);