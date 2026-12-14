
const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

function gcd(a, b) {
    while (b !== 0n) {
        [a, b] = [b, a % b];
    }
    return a;
}

function lcm(a, b) {
    return (a / gcd(a, b)) * b;
}

function isNatural(value) {
    return typeof value === "string" && /^[1-9]\d*$/.test(value);
}

app.get("/redwanshahriarshubho_1789_gmail_com", (req, res) => {
    const { x, y } = req.query;

    res.type("text/plain");

    if (!isNatural(x) || !isNatural(y)) {
        return res.send("NaN");
    }

    const result = lcm(BigInt(x), BigInt(y));

    res.send(result.toString());
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
