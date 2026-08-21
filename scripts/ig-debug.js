const fs = require("fs");

function decodeIgString(s) {
  return s
    .replace(/\\+\//g, "/")
    .replace(/\\u0026/gi, "&")
    .replace(/\\u00253d/gi, "=")
    .replace(/\\u003d/gi, "=")
    .replace(/\\n/g, " ")
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) =>
      String.fromCharCode(parseInt(h, 16)),
    )
    .replace(/\\+/g, "")
    .trim();
}

(async () => {
  const ua =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

  // 1) embed page
  const embedHtml = await (
    await fetch("https://www.instagram.com/aimil_animalhealth/embed/", {
      headers: { "User-Agent": ua, "Accept-Language": "en-US,en;q=0.9" },
    })
  ).text();
  fs.writeFileSync("tmp-ig.html", embedHtml);

  // Parse display_url directly (more reliable than /media redirect in Next)
  const posts = [];
  const seen = new Set();
  const re =
    /\\"shortcode\\":\\"([A-Za-z0-9_-]+)\\",\\"is_video\\":(true|false),\\"dimensions\\":\{\\"height\\":\d+,\\"width\\":\d+\},\\"display_url\\":\\"((?:\\\\.|[^"\\])*)\\"/g;
  let m;
  while ((m = re.exec(embedHtml))) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    posts.push({
      shortcode: m[1],
      isVideo: m[2] === "true",
      image: decodeIgString(m[3]),
    });
  }
  console.log("embed parsed", posts.length);
  console.log(posts.slice(0, 3));

  // 2) try profile page with mobile
  const profileHtml = await (
    await fetch("https://www.instagram.com/aimil_animalhealth/", {
      headers: { "User-Agent": ua, "Accept-Language": "en-US,en;q=0.9" },
    })
  ).text();
  fs.writeFileSync("tmp-ig-profile.html", profileHtml);
  console.log(
    "profile len",
    profileHtml.length,
    "shortcode_media",
    (profileHtml.match(/shortcode_media/g) || []).length,
    "edge_owner",
    (profileHtml.match(/edge_owner_to_timeline_media/g) || []).length,
  );

  // 3) web_profile_info
  const api = await fetch(
    "https://www.instagram.com/api/v1/users/web_profile_info/?username=aimil_animalhealth",
    {
      headers: {
        "User-Agent": ua,
        "X-IG-App-ID": "936619743392459",
        Accept: "*/*",
      },
    },
  );
  console.log("web_profile_info", api.status);
  const apiText = await api.text();
  console.log("api start", apiText.slice(0, 200));
  if (api.ok) {
    try {
      const j = JSON.parse(apiText);
      const edges =
        j?.data?.user?.edge_owner_to_timeline_media?.edges ||
        j?.data?.user?.edge_felix_video_timeline?.edges ||
        [];
      console.log("edges", edges.length);
      if (edges[0]) console.log(Object.keys(edges[0].node || {}));
    } catch (e) {
      console.log("parse fail", e.message);
    }
  }

  // 4) test image fetchability
  if (posts[0]) {
    const img = await fetch(posts[0].image, {
      headers: { "User-Agent": ua, Referer: "https://www.instagram.com/" },
    });
    console.log("image fetch", img.status, img.headers.get("content-type"));
  }
})();
