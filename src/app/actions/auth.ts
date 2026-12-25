"use server";

import { redirect } from "next/navigation";
import { login, signup } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import { safeNext } from "@/lib/query";
import { session } from "@/lib/session";

export type CredentialsState = { message?: string; username?: string };

async function enter(call: typeof login, formData: FormData): Promise<CredentialsState> {
  const username = String(formData.get("username") ?? "");
  try {
    const { token } = await call({ username, password: String(formData.get("password") ?? "") });
    await session.set(token);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    // The API's 401 says "login required", which is the wrong thing to tell someone who is logging in.
    return { username, message: error.status === 401 ? "아이디나 비밀번호가 맞지 않습니다" : error.message };
  }
  redirect(safeNext(formData.get("next")));
}

export async function loginAction(_: CredentialsState, formData: FormData) {
  return enter(login, formData);
}

export async function signupAction(_: CredentialsState, formData: FormData) {
  return enter(signup, formData);
}

export async function logoutAction() {
  await session.clear();
  redirect("/");
}
