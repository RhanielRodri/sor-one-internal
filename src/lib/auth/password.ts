import { createHash, scryptSync, timingSafeEqual } from "node:crypto";

function sha256(value: string) {
  return createHash("sha256").update(value, "utf8").digest();
}

function verifyScryptHash(received: string, storedHash: string) {
  const parts = storedHash.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }
  const [, salt, expectedHex] = parts;
  if (!salt || !expectedHex || expectedHex.length % 2 !== 0) {
    return false;
  }
  const expected = Buffer.from(expectedHex, "hex");
  const derived = scryptSync(received, salt, expected.length);
  return derived.length === expected.length && timingSafeEqual(derived, expected);
}

export function passwordsMatch(received: string, expected: string) {
  if (!received || !expected) {
    return false;
  }

  if (expected.startsWith("scrypt$")) {
    return verifyScryptHash(received, expected);
  }

  return timingSafeEqual(sha256(received), sha256(expected));
}
