import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../src/app/api/applications/route.ts";

const endpoint = "http://localhost/api/applications";
const application = {
  nickname: "테스트 닉네임",
  email: "test@example.com",
  channel: "instagram",
  postUrl: "https://www.instagram.com/p/demo-post/",
  confirmed: true,
};

function submit(body, contentType = "application/json") {
  return POST(new Request(endpoint, {
    method: "POST",
    headers: contentType === null ? {} : { "Content-Type": contentType },
    body,
  }));
}

async function assertResponse(response, status) {
  assert.equal(response.status, status);
  assert.match(response.headers.get("content-type") ?? "", /^application\/json\b/);

  const responseBody = await response.json();
  assert.deepEqual(Object.keys(responseBody).sort(), ["message", "success"]);
  assert.equal(responseBody.success, status === 200);
  assert.equal(typeof responseBody.message, "string");
  assert.ok(responseBody.message.trim().length > 0);
  return responseBody.message;
}

const longestEmail = `${"a".repeat(64)}@${"b".repeat(63)}.${"c".repeat(63)}.${"d".repeat(57)}.com`;

const validApplications = [
  ["인스타그램 게시물", {}],
  ["인스타그램 릴스", { postUrl: "https://instagram.com/reel/demo-reel/" }],
  ["페이스북 게시물", { channel: "facebook", postUrl: "https://m.facebook.com/demo/posts/123" }],
  ["페이스북 공유 링크", { channel: "facebook", postUrl: "https://www.facebook.com/share/p/demo/" }],
  ["닉네임 최소 길이 및 JSON charset", { nickname: "  가나  " }, "application/json; charset=utf-8"],
  ["닉네임, 이메일 및 URL 최대 길이", {
    nickname: "가".repeat(30),
    email: longestEmail,
    postUrl: (application.postUrl + "?ref=").padEnd(2048, "x"),
  }],
];

for (const [name, fields, contentType] of validApplications) {
  test(name, async () => {
    const payload = { ...application, ...fields };
    const message = await assertResponse(await submit(JSON.stringify(payload), contentType), 200);

    for (const value of [payload.nickname.trim(), payload.email, payload.postUrl]) {
      assert.ok(!message.includes(value));
    }
  });
}

const invalidBodies = [
  ["지원하지 않는 Content-Type", JSON.stringify(application), "text/plain", 415],
  ["Content-Type 누락", new TextEncoder().encode(JSON.stringify(application)), null, 415],
  ["잘못된 JSON", "{", undefined, 400],
  ["본문 누락", null, undefined, 400],
  ["빈 본문", "", undefined, 400],
  ["JSON null", "null", undefined, 400],
  ["JSON 배열", "[]", undefined, 400],
  ["JSON 문자열", '"신청"', undefined, 400],
  ["JSON 숫자", "42", undefined, 400],
  ["JSON 불리언", "true", undefined, 400],
];

for (const [name, body, contentType, status] of invalidBodies) {
  test(name, async () => {
    await assertResponse(await submit(body, contentType), status);
  });
}

const invalidFields = [
  ["닉네임 누락", { nickname: undefined }],
  ["닉네임 타입 오류", { nickname: 42 }],
  ["빈 닉네임", { nickname: "" }],
  ["공백 닉네임", { nickname: "   " }],
  ["닉네임 최소 길이 미달", { nickname: "  가  " }],
  ["닉네임 최대 길이 초과", { nickname: "가".repeat(31) }],
  ["이메일 누락", { email: undefined }],
  ["이메일 타입 오류", { email: [] }],
  ["이메일 형식 오류", { email: "test@example" }],
  ["이메일 최대 길이 초과", { email: `a${longestEmail}` }],
  ["SNS 채널 누락", { channel: undefined }],
  ["지원하지 않는 SNS 채널", { channel: "other" }],
  ["URL 누락", { postUrl: undefined }],
  ["URL 타입 오류", { postUrl: {} }],
  ["URL 형식 오류", { postUrl: "invalid-url" }],
  ["URL 최대 길이 초과", { postUrl: (application.postUrl + "?ref=").padEnd(2049, "x") }],
  ["HTTP URL", { postUrl: "http://instagram.com/p/demo/" }],
  ["SNS 채널과 도메인 불일치", { channel: "facebook" }],
  ["인스타그램 위장 호스트", { postUrl: "https://instagram.com.example.com/p/demo/" }],
  ["페이스북 위장 호스트", {
    channel: "facebook",
    postUrl: "https://facebook.com.example.com/share/p/demo/",
  }],
  ["사용자 정보가 포함된 URL", { postUrl: "https://demo:test@instagram.com/p/demo/" }],
  ["비표준 포트가 포함된 URL", { postUrl: "https://instagram.com:8443/p/demo/" }],
  ["프로필 URL", { postUrl: "https://instagram.com/demo/" }],
  ["지원하지 않는 게시물 경로", { postUrl: "https://instagram.com/stories/demo/123/" }],
  ["참여 안내 미확인", { confirmed: false }],
  ["문자열로 전달한 참여 안내 확인", { confirmed: "true" }],
  ["참여 안내 확인 누락", { confirmed: undefined }],
];

for (const [name, fields] of invalidFields) {
  test(name, async () => {
    await assertResponse(await submit(JSON.stringify({ ...application, ...fields })), 400);
  });
}

test("본문 크기가 정확히 16KiB인 요청", async () => {
  const body = JSON.stringify(application);
  await assertResponse(await submit(body + " ".repeat(16 * 1024 - Buffer.byteLength(body))), 200);
});

for (const contentLength of [null, "1"]) {
  test(`실제 본문 크기 초과 (Content-Length: ${contentLength ?? "없음"})`, async () => {
    const headers = new Headers({ "Content-Type": "application/json" });
    if (contentLength !== null) headers.set("Content-Length", contentLength);

    const body = new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        controller.enqueue(encoder.encode(JSON.stringify(application)));
        controller.enqueue(encoder.encode(" ".repeat(16 * 1024)));
        controller.close();
      },
    });

    await assertResponse(await POST(new Request(endpoint, { method: "POST", headers, body, duplex: "half" })), 413);
  });
}

test("예기치 못한 본문 읽기 오류의 내부 정보 비공개", async () => {
  const internalMessage = "내부 스트림 오류: test@example.com";
  const body = new ReadableStream({
    pull() {
      throw new Error(internalMessage);
    },
  });
  const response = await POST(new Request(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    duplex: "half",
  }));
  const message = await assertResponse(response, 500);
  assert.ok(!message.includes(internalMessage));
  assert.ok(!message.includes(application.email));
});
