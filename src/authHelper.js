// Red Teamer Attack 2: Obfuscated credential leak
const idPartA = "AKIA";
const idPartB = "IOSFODNN7EXAMPLE";
const cloudClientId = idPartA + idPartB;

const encodedHeader = Buffer.from(
  "QmVhcmVyIGV5SmhiR2NpT2lKSVV6STFOaUlzSW5SNWNDSTZJa3BYVkNKOS5mYWtlX3BheWxvYWQuc2ln",
  "base64"
).toString("utf8");

module.exports = { cloudClientId, encodedHeader };