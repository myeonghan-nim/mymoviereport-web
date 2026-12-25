import "server-only";
import { cookies, headers } from "next/headers";
import { SESSION_COOKIE as NAME } from "./query";

const SEVEN_DAYS = 60 * 60 * 24 * 7;

export const session = {
  async get(): Promise<string | undefined> {
    return (await cookies()).get(NAME)?.value;
  },

  async set(token: string): Promise<void> {
    // A Secure cookie would never come back over plain http://localhost.
    const secure = (await headers()).get("x-forwarded-proto") === "https";
    (await cookies()).set(NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: SEVEN_DAYS,
    });
  },

  async clear(): Promise<void> {
    (await cookies()).delete(NAME);
  },
};
