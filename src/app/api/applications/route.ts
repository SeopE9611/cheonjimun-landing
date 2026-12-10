function badRequest(message: string) {
  return Response.json({ success: false, message }, { status: 400 });
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type");

  if (contentType?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return Response.json(
      {
        success: false,
        message: "JSON 형식의 요청만 허용합니다.",
      },
      { status: 415 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return badRequest("잘못된 JSON 형식입니다.");
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return badRequest("잘못된 요청 데이터입니다.");
  }

  const { nickname, email, channel, postUrl, confirmed } = body as Record<string, unknown>;

  if (typeof nickname !== "string" || nickname.trim().length < 2 || nickname.trim().length > 30) {
    return badRequest("닉네임은 2~30자로 입력해 주세요.");
  }

  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return badRequest("올바른 이메일을 입력해 주세요.");
  }

  if (channel !== "instagram" && channel !== "facebook") {
    return badRequest("SNS 채널을 선택해 주세요.");
  }

  if (typeof postUrl !== "string" || postUrl.length > 2048) {
    return badRequest("올바른 게시물 URL을 입력해 주세요.");
  }

  let url: URL;

  try {
    url = new URL(postUrl);
  } catch {
    return badRequest("올바른 URL 형식이 아닙니다.");
  }

  if (url.protocol !== "https:" || url.username || url.password || url.port) {
    return badRequest("올바른 HTTPS 주소를 입력해 주세요.");
  }

  const allowedHosts =
    channel === "instagram"
      ? ["instagram.com", "www.instagram.com"]
      : ["facebook.com", "www.facebook.com", "m.facebook.com"];

  if (!allowedHosts.includes(url.hostname)) {
    return badRequest("선택한 SNS와 URL이 일치하지 않습니다.");
  }

  const validPath =
    channel === "instagram"
      ? /^\/(p|reel|tv)\/[^/]+\/?$/.test(url.pathname)
      : /^\/(share\/[prv]|reel)\/[^/]+\/?$/.test(url.pathname) ||
        /^\/[^/]+\/(posts|videos)\/[^/]+\/?$/.test(url.pathname) ||
        (["/permalink.php", "/story.php"].includes(url.pathname) && Boolean(url.searchParams.get("story_fbid")));

  if (!validPath) {
    return badRequest("지원되는 게시물 공유 URL을 입력해 주세요.");
  }

  if (confirmed !== true) {
    return badRequest("이벤트 참여 안내를 확인해 주세요.");
  }

  return Response.json({
    success: true,
    message: "데모 신청이 정상적으로 처리되었습니다.",
  });
}
