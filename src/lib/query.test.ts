import assert from "node:assert/strict";
import { test } from "node:test";
import { movieQuery, needsLogin, safeNext } from "./query.ts";

test("safeNext keeps paths inside the site", () => {
  assert.equal(safeNext("/me"), "/me");
  assert.equal(safeNext("/movies?page=2"), "/movies?page=2");
});

test("safeNext sends everything else home", () => {
  for (const value of [
    "https://evil.example",
    "//evil.example",
    "/\\evil.example",
    "/\t/evil.example",
    "me",
    "",
    undefined,
    ["/me", "/movies"],
  ]) {
    assert.equal(safeNext(value), "/", JSON.stringify(value));
  }
});

test("movieQuery keeps only known, non-empty conditions", () => {
  const query = movieQuery({
    q: " 기생충 ",
    genre: "",
    min_score: "7",
    max_score: undefined,
    sort: "score",
    page: "abc",
    utm_source: "x",
  });
  assert.equal(query.toString(), new URLSearchParams({ q: "기생충", min_score: "7", sort: "score", page: "abc" }).toString());
});

test("movieQuery takes the first value of a repeated condition", () => {
  assert.equal(movieQuery({ genre: ["드라마", "액션"] }).get("genre"), "드라마");
});

test("movieQuery of nothing is empty", () => {
  assert.equal(movieQuery({}).toString(), "");
});

test("needsLogin marks my page and the post editor", () => {
  for (const path of ["/me", "/me/anything", "/posts/3/edit"]) assert.equal(needsLogin(path), true, path);
  for (const path of ["/", "/meow", "/movies/1", "/posts/3", "/posts/x/edit", "/login"]) {
    assert.equal(needsLogin(path), false, path);
  }
});
