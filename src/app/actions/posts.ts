"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import { createPost, deletePost, getPost, updatePost } from "@/lib/api/posts";

export type PostValues = { title: string; content: string; score: string; published: boolean };
export type PostState = { message?: string; values?: PostValues };

function read(formData: FormData): PostValues {
  return {
    title: String(formData.get("title") ?? ""),
    content: String(formData.get("content") ?? ""),
    score: String(formData.get("score") ?? ""),
    published: formData.get("published") === "on",
  };
}

// Home, ranks and the movie's count and average are cached; the writer must see the change at once.
function refresh(movieId: number) {
  updateTag("posts");
  updateTag(`movie:${movieId}`);
}

// Anyone can call an action directly with any id. The API decides who may do what;
// its refusal comes back as the message, and the form keeps what was typed.
async function save(formData: FormData, call: (values: PostValues) => Promise<{ id: number; movie: { id: number } }>) {
  const values = read(formData);
  let post;
  try {
    post = await call(values);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { message: error.message, values };
  }
  refresh(post.movie.id);
  redirect(`/posts/${post.id}`);
}

export async function createPostAction(movieId: number, _: PostState, formData: FormData): Promise<PostState> {
  return save(formData, (values) => createPost({ ...values, movie_id: movieId, score: Number(values.score) }));
}

export async function updatePostAction(id: number, _: PostState, formData: FormData): Promise<PostState> {
  return save(formData, (values) => updatePost(id, { ...values, score: Number(values.score) }));
}

export async function deletePostAction(id: number): Promise<PostState> {
  let movieId;
  try {
    movieId = (await getPost(String(id))).movie.id;
    await deletePost(id);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return { message: error.message };
  }
  refresh(movieId);
  redirect(`/movies/${movieId}`);
}
