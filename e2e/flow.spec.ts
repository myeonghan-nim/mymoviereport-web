import { expect, test, type Page } from "@playwright/test";

const PASSWORD = "flow-check-1234";

async function signUp(page: Page, prefix: string) {
  const username = `${prefix}_${Date.now().toString(36)}`;
  await page.goto("/signup");
  await page.getByLabel("아이디").fill(username);
  await page.getByLabel("비밀번호").fill(PASSWORD);
  await page.getByRole("button", { name: "가입" }).click();
  await expect(page.getByRole("link", { name: username })).toBeVisible();
  return username;
}

test("a new visitor signs up, logs in, writes a post and finds it on the home page", async ({ page }) => {
  const username = `flow_${Date.now().toString(36)}`;
  const password = "flow-check-1234";
  const title = `흐름 검사 ${username}`;

  await page.goto("/signup");
  await page.getByLabel("아이디").fill(username);
  await page.getByLabel("비밀번호").fill(password);
  await page.getByRole("button", { name: "가입" }).click();
  await page.getByRole("button", { name: "로그아웃" }).click();
  await expect(page.getByRole("link", { name: "로그인" })).toBeVisible();

  // Once only: the API counts login attempts per username.
  await page.goto("/login");
  await page.getByLabel("아이디").fill(username);
  await page.getByLabel("비밀번호").fill(password);
  await page.getByRole("button", { name: "로그인" }).click();
  await expect(page.getByRole("link", { name: username })).toBeVisible();

  await page.goto("/movies");
  await page.locator('main a[href^="/movies/"]').first().click();
  // The movie list stays in the page, hidden, and its search form has a "제목" field of its own.
  const form = page.getByRole("region", { name: "감상문 쓰기" });
  await form.getByLabel("제목").fill(title);
  await form.getByLabel("본문").fill("흐름 검사가 남긴 글입니다. #검사");
  await form.getByLabel("점수").selectOption("7");
  await form.getByRole("button", { name: "감상문 올리기" }).click();
  await expect(page).toHaveURL(/\/posts\/\d+$/);
  await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();

  await page.goto("/");
  await expect(page.getByRole("link", { name: new RegExp(title) })).toBeVisible();

  await page.goto("/me");
  await expect(page.getByRole("heading", { name: "내 감상문 1편" })).toBeVisible();
  await expect(page.getByRole("region", { name: "볼 만한 영화" }).getByRole("link").first()).toBeVisible();
});

test("the login screen sends a logged-in visitor home", async ({ page }) => {
  await signUp(page, "home");

  await page.goto("/login");

  await expect(page).toHaveURL(/\/$/);
});

test("no page lets another site put it in a frame", async ({ request }) => {
  const headers = (await request.get("/")).headers();

  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-frame-options"]).toBe("DENY");
});

test("changing the password keeps this browser logged in", async ({ page }) => {
  await signUp(page, "pass");
  await page.goto("/me");
  await page.getByLabel("지금 비밀번호").fill(PASSWORD);
  await page.getByLabel("새 비밀번호").fill("flow-check-5678");

  await page.getByRole("button", { name: "비밀번호 바꾸기" }).click();

  await expect(page.getByRole("status")).toHaveText("비밀번호를 바꿨습니다");
  // The API ended the token this browser had; only the new one opens this page.
  await page.goto("/me");
  await expect(page.getByRole("heading", { name: "내 감상문 0편" })).toBeVisible();
});

test("withdrawing takes the visitor's post out of the movie's count at once", async ({ page }) => {
  await signUp(page, "bye");
  await page.goto("/movies");
  await page.locator('main a[href^="/movies/"]').first().click();
  const form = page.getByRole("region", { name: "감상문 쓰기" });
  await expect(form).toBeVisible();
  const movie = page.url();
  const count = page.getByText(/감상문 \d+편의 평균/).filter({ visible: true });
  const before = Number((await count.textContent())!.match(/\d+/)![0]);
  await form.getByLabel("제목").fill("탈퇴 검사");
  await form.getByLabel("점수").selectOption("7");
  await form.getByRole("button", { name: "감상문 올리기" }).click();
  await expect(page).toHaveURL(/\/posts\/\d+$/);
  await page.goto(movie);
  await expect(count).toHaveText(`감상문 ${before + 1}편의 평균`);

  await page.goto("/me");
  await page.getByText("탈퇴", { exact: true }).click();
  await page.getByRole("button", { name: "탈퇴하고 모두 지우기" }).click();
  await expect(page.getByRole("link", { name: "로그인" })).toBeVisible();

  await page.goto(movie);
  await expect(count).toHaveText(`감상문 ${before}편의 평균`);
});
