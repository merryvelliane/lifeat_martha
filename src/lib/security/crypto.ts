import crypto from "crypto";

const ALGORITHM = "aes-256-gcm";
const DEFAULT_DEV_KEY =
  "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef";

function getEncryptionKey(): Buffer {
  const hexKey = process.env.PII_ENCRYPTION_KEY || DEFAULT_DEV_KEY;
  if (hexKey.length !== 64) {
    throw new Error("PII_ENCRYPTION_KEY harus berupa 64 karakter hex (32 byte).");
  }
  return Buffer.from(hexKey, "hex");
}

export function encryptPii(plainText: string): string {
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([
    cipher.update(plainText, "utf8"),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();
  return `${iv.toString("hex")}:${authTag.toString("hex")}:${encrypted.toString("hex")}`;
}

export function decryptPii(cipherText: string): string {
  const [ivHex, tagHex, dataHex] = cipherText.split(":");
  if (!ivHex || !tagHex || !dataHex) {
    throw new Error("Format ciphertext PII tidak valid.");
  }
  const key = getEncryptionKey();
  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    key,
    Buffer.from(ivHex, "hex")
  );
  decipher.setAuthTag(Buffer.from(tagHex, "hex"));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(dataHex, "hex")),
    decipher.final(),
  ]);
  return decrypted.toString("utf8");
}

export function hashIdentifier(value: string): string {
  const salt = process.env.PII_HASH_SALT || "local-dev-salt-kpr-madyopuro";
  return crypto
    .createHash("sha256")
    .update(`${salt}:${value.trim().toLowerCase()}`)
    .digest("hex");
}

export function generateSecureToken(): string {
  return crypto.randomBytes(24).toString("hex");
}

export function normalizeIndonesianWa(input: string): string | null {
  const digits = input.replace(/[^\d]/g, "");
  if (digits.startsWith("08") && digits.length >= 10 && digits.length <= 14) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith("628") && digits.length >= 11 && digits.length <= 15) {
    return digits;
  }
  return null;
}
