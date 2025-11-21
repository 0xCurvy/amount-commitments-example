import { buildBabyjub, buildEddsa } from "circomlibjs";
import { buildPoseidon } from "circomlibjs";

const babyjub = await buildBabyjub();
const eddsa = await buildEddsa();
const poseidon = await buildPoseidon();

const { Base8 } = eddsa.babyJub;

const G = Base8;
const H = babyjub.mulPointEscalar(Base8, 123n); // TODO: Hash to curve point

export const pedersenCommitment = (amount: bigint, sharedSecret: bigint) => {
    return babyjub.addPoint(babyjub.mulPointEscalar(G, amount), babyjub.mulPointEscalar(H, sharedSecret));
}