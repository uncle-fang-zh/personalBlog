import { cookies } from "next/headers";
import { getBindings } from "./env";

const COOKIE = "admin_token";

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password + ":my-blog-salt");
  const digest = await crypto.subtle.digest("SHA-256", data);
  return toHex(digest);
}

export async function verifyPassword(password: string): Promise<boolean> {
  const { ADMIN_PASSWORD } = await getBindings();
  if (!ADMIN_PASSWORD) return false;
  return (await hashPassword(password)) === (await hashPassword(ADMIN_PASSWORD));
}

export async function makeToken(): Promise<string> {
  const { ADMIN_PASSWORD } = await getBindings();
  return hashPassword(ADMIN_PASSWORD || "changeme");
}

export async function isAuthed(): Promise<boolean> {
  const expected = await makeToken();
  const token = (await cookies()).get(COOKIE)?.value;
  return !!token && token === expected;
}
