import { createHash, randomBytes } from "crypto";

const API_KEY_PREFIX = "sk_zerly_";

export const maskApiKey = (key: string) => {
  if (key.length < 12) {
    return "sk_zerly_********";
  }

  return `${key.slice(0, 10)}${"*".repeat(Math.max(6, key.length - 14))}${key.slice(-4)}`;
};

export const hashApiKey = (rawKey: string) =>
  createHash("sha256").update(rawKey, "utf8").digest("hex");

export const createApiKey = () => {
  const token = randomBytes(16).toString("hex");
  const rawKey = `${API_KEY_PREFIX}${token}`;

  return {
    rawKey,
    keyHash: hashApiKey(rawKey),
  };
};

export const extractBearerToken = (authorization: string | null) => {
  if (!authorization) return null;

  const [scheme, token] = authorization.split(" ");
  if (scheme !== "Bearer" || !token) return null;

  return token.trim();
};
