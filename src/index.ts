import { buildBabyjub, buildEddsa } from "circomlibjs";
import { randomBytes } from "crypto";
import { pedersenCommitment } from "./utils";

const babyjub = await buildBabyjub();

const eddsa = await buildEddsa();
const { Base8 } = eddsa.babyJub;

// Input note amounts
const amounts = [
    100, 200, 300, 400, 500, 600, 700, 800, 900, 1000
].map(BigInt);

// Output note amounts
const outputAmounts = [
    100 + 200 + 300 + 400 + 500 + 600, 
    700 + 800 + 900 + 1000].map(BigInt);
const sharedSecrets: bigint[] = [];

// Shared secrets for input notes
for (let i = 0; i < 10; i++) {
    sharedSecrets.push(BigInt('0x' + randomBytes(31).toString("hex")));
}

// Shared secrets for output notes
const sharedOutputSecrets: bigint[] = [
    sharedSecrets[0] + sharedSecrets[1] + sharedSecrets[2] + sharedSecrets[3] + sharedSecrets[4] + sharedSecrets[5], // 1-6
    sharedSecrets[6] + sharedSecrets[7] + sharedSecrets[8] + sharedSecrets[9], // 7-10
];

// Generate input and Pedersen commitments: amount * G + sharedSecret * H
const inputCommitments = amounts.map((amount: bigint, index: number) => pedersenCommitment(amount, sharedSecrets[index]));
const outputCommitments = outputAmounts.map((amount: bigint, index: number) => pedersenCommitment(amount, sharedOutputSecrets[index]));

// Compute cumulative input and output commitments
const totalInputCommitment = inputCommitments.reduce((acc, curr) => babyjub.addPoint(acc, curr), Base8);
const totalOutputCommitment = outputCommitments.reduce((acc, curr) => babyjub.addPoint(acc, curr), Base8);


console.log("Total Input Commitment:");
console.log(babyjub.F.toObject(totalInputCommitment[0]));
console.log(babyjub.F.toObject(totalInputCommitment[1]));
console.log("--------------------------------");
console.log("Total Input Commitment:");
console.log(babyjub.F.toObject(totalOutputCommitment[0]));
console.log(babyjub.F.toObject(totalOutputCommitment[1]));