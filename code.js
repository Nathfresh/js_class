const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function limitedAccess(accessId) {

    const accessIds = [
        "Phoenix",
        "Glasses",
        "Midnight",
        "K9",
        "White",
        "OBJ",
        "First",
        "Last",
        "Black",
        "NO"
    ];

    if (accessIds.includes(accessId)) {
        return "\x1b[32mAccess Granted\x1b[0m";
    } else {
        return "\x1b[31mAccess Denied\x1b[0m";
    }
}

rl.question("Enter Code Name: ", function(accessId) {
    console.log(limitedAccess(accessId));
    rl.close();
});