const { handleUnoCommand } = require("../handlers/unoHandler");

const roomId = "grup-sekolah";

console.log("=== TEST UNO HANDLER ===");

// Pemain 1 membuat ruang
console.log("\n1. HOST MEMBUAT RUANG");
console.log(
    handleUnoCommand(roomId, "Pemain1", "!uno buat")
);

// Pemain 2 bergabung
console.log("\n2. PEMAIN 2 BERGABUNG");
console.log(
    handleUnoCommand(roomId, "Pemain2", "!uno gabung")
);

// Pemain 3 mencoba bergabung
console.log("\n3. PEMAIN 3 BERGABUNG");
console.log(
    handleUnoCommand(roomId, "Pemain3", "!uno gabung")
);

// Host memulai permainan
console.log("\n4. HOST MEMULAI PERMAINAN");
console.log(
    handleUnoCommand(roomId, "Pemain1", "!uno mulai")
);

// Pemain 1 melihat kartu
console.log("\n5. KARTU PEMAIN 1");
console.log(
    handleUnoCommand(roomId, "Pemain1", "!uno kartu")
);

// Pemain 2 melihat kartu
console.log("\n6. KARTU PEMAIN 2");
console.log(
    handleUnoCommand(roomId, "Pemain2", "!uno kartu")
);

// Pemain melihat status
console.log("\n7. STATUS PERMAINAN");
console.log(
    handleUnoCommand(roomId, "Pemain1", "!uno status")
);
console.log("\n8. PEMAIN 1 MENGAMBIL KARTU");
console.log(
    handleUnoCommand(roomId, "Pemain1", "!uno ambil")
);

console.log("\n9. STATUS SETELAH MENGAMBIL KARTU");
console.log(
    handleUnoCommand(roomId, "Pemain1", "!uno status")
);
console.log("\n10. PEMAIN 2 MEMAINKAN KARTU");
console.log(
    handleUnoCommand(roomId, "Pemain2", "!uno main 1")
);

console.log("\n11. STATUS SETELAH KARTU DIMAINKAN");
console.log(
    handleUnoCommand(roomId, "Pemain2", "!uno status")
);
console.log("\n12. KARTU PEMAIN 2 SETELAH GAGAL MAIN");
console.log(
    handleUnoCommand(roomId, "Pemain2", "!uno kartu")
);
console.log("\n13. PEMAIN 2 MEMAINKAN WILD");
console.log(
    handleUnoCommand(roomId, "Pemain2", "!uno main 1 merah")
);

console.log("\n14. STATUS SETELAH WILD");
console.log(
    handleUnoCommand(roomId, "Pemain2", "!uno status")
);
