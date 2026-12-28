export const SESSION_COOKIE_NAME = "sor_admin_session";
export const SESSION_DURATION_SECONDS = 60 * 60 * 8;

type SessionPayload = {
  expiresAt: number;
};

function encodeBase64UrlBytes(bytes: Uint8Array) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function encodeBase64Url(value: string) {
  return encodeBase64UrlBytes(new TextEncoder().encode(value));
}

function decodeBase64UrlBytes(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padding = "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(normalized + padding);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function decodeBase64Url(value: string) {
  return new TextDecoder().decode(decodeBase64UrlBytes(value));
}

async function importHmacKey(secret: string, usage: KeyUsage) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    [usage],
  );
}

async function sign(value: string, secret: string) {
  const key = await importHmacKey(secret, "sign");
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(value),
  );
  return encodeBase64UrlBytes(new Uint8Array(signature));
}

export async function createSessionToken(secret: string) {
  const payload: SessionPayload = {
    expiresAt: Date.now() + SESSION_DURATION_SECONDS * 1000,
  };
  const encodedPayload = encodeBase64Url(JSON.stringify(payload));
  const signature = await sign(encodedPayload, secret);

  return `${encodedPayload}.${signature}`;
}

export async function verifySessionToken(token: string, secret: string) {
  const parts = token.split(".");
  if (parts.length !== 2) {
    return false;
  }

  const [encodedPayload, receivedSignature] = parts;
  if (!encodedPayload || !receivedSignature) {
    return false;
  }

  try {
    const key = await importHmacKey(secret, "verify");
    const signatureBytes = decodeBase64UrlBytes(receivedSignature);
    const validSignature = await crypto.subtle.verify(
      "HMAC",
      key,
      signatureBytes,
      new TextEncoder().encode(encodedPayload),
    );

    if (!validSignature) {
      return false;
    }

    const payload = JSON.parse(
      decodeBase64Url(encodedPayload),
    ) as SessionPayload;

    return (
      typeof payload.expiresAt === "number" &&
      payload.expiresAt > Date.now()
    );
  } catch {
    return false;
  }
}
