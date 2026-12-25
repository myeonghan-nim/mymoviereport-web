import assert from "node:assert/strict";
import { test } from "node:test";
import { guestOnly, isId, movieQuery, needsLogin, pageParam, safeNext } from "./query.ts";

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

test("safeNext never lands on the address that logs out", () => {
  for (const value of ["/session/expired", "/session/expired?next=/me", "/session/../session/expired", "/SESSION/expired"]) {
    assert.equal(safeNext(value), "/", value);
  }
  assert.equal(safeNext("/sessions"), "/sessions");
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

test("pageParam falls back to the first page for anything the API would refuse", () => {
  assert.equal(pageParam("3"), "3");
  for (const value of ["abc", "0", "-1", "1.5", "", "99999999999", undefined, ["2", "3"]]) {
    assert.equal(pageParam(value), "1", JSON.stringify(value));
  }
});

test("isId accepts only a plain positive number", () => {
  for (const value of ["1", "42", "999999"]) assert.equal(isId(value), true, value);
  for (const value of ["01", "0", "-1", "1.5", "abc", "../me", "1/../2", "", "12345678901234567890"]) {
    assert.equal(isId(value), false, value);
  }
});

test("guestOnly marks the login and signup screens", () => {
  for (const path of ["/login", "/signup"]) assert.equal(guestOnly(path), true, path);
  for (const path of ["/", "/me", "/login/x", "/signups", "/session/expired"]) assert.equal(guestOnly(path), false, path);
});
