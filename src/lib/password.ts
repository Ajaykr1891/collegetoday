import { randomBytes, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

// Passwords are never stored. We store a one-way "hash": a scrambled form that cannot be turned back into the
// password, made with scrypt (built into Node, so no extra package is needed). Every password gets its own random
// "salt", so two people with the same password still get different hashes.
//
// Stored text looks like:  scrypt$32768$8$3$<salt>$<hash>   (the numbers are the cost settings used)
// The settings can be raised later; old hashes keep working because they carry their own settings.
//
// NOTE: scripts/create-admin.mjs has a copy of the hashing steps (it must run on plain Node). Keep them identical.

const KEY_LENGTH = 64;
const COST = { N: 32768, r: 8, p: 3 } as const;
const MAX_MEMORY = 128 * 1024 * 1024;

const derive = (password: string, salt: Buffer, N: number, r: number, p: number) =>
  new Promise<Buffer>((resolve, reject) => {
    const options: ScryptOptions = { N, r, p, maxmem: MAX_MEMORY };
    scrypt(password.normalize("NFKC"), salt, KEY_LENGTH, options, (error, key) => (error ? reject(error) : resolve(key)));
  });

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await derive(password, salt, COST.N, COST.r, COST.p);
  return ["scrypt", COST.N, COST.r, COST.p, salt.toString("base64"), key.toString("base64")].join("$");
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [scheme, n, r, p, salt, hash] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  try {
    const expected = Buffer.from(hash, "base64");
    const actual = await derive(password, Buffer.from(salt, "base64"), Number(n), Number(r), Number(p));
    return actual.length === expected.length && timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

/**
 * A made-up hash with the normal settings. When someone tries an email that does not exist we still check the
 * password against this, so the answer takes the same time and cannot reveal which emails have accounts.
 */
export const DUMMY_HASH = "scrypt$32768$8$3$AAAAAAAAAAAAAAAAAAAAAA==$" + Buffer.alloc(KEY_LENGTH).toString("base64");

