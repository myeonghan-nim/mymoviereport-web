"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import { changePassword, deleteMe } from "@/lib/api/me";
import { session } from "@/lib/session";

export type AccountState = { message?: string; done?: boolean };

export async function changePasswordAction(_: AccountState, formData: FormData): Promise<AccountState> {
  let token: string;
  try {
    ({ token } = await changePassword({
      current_password: String(formData.get("current_password") ?? ""),
      new_password: String(formData.get("new_password") ?? ""),
    }));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { message: error.message };
  }
  // The API ended every earlier token, the one in this browser's cookie included.
  await session.set(token);
  return { message: "비밀번호를 바꿨습니다", done: true };
}

export async function withdrawAction(): Promise<AccountState> {
  try {
    await deleteMe();
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { message: error.message };
  }
  await session.clear();
  // shortcut: the posts went with the account, but each movie's cached count and average stay until that cache refreshes (about an hour, a day at most); tag them when that matters.
  updateTag("posts");
  redirect("/");
}
