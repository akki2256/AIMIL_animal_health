export const instagramProfile = {
  handle: "@aimil_animalhealth",
  username: "aimil_animalhealth",
  href: "https://www.instagram.com/aimil_animalhealth/",
} as const;

export type InstagramPost = {
  id: string;
  shortcode: string;
  image: string;
  alt: string;
  caption: string;
  href: string;
  isVideo: boolean;
};

function decodeIgString(s: string) {
  return s
    .replace(/\\+\//g, "/")
    .replace(/\\u0026/gi, "&")
    .replace(/\\u00253d/gi, "=")
    .replace(/\\u003d/gi, "=")
    .replace(/\\n/g, " ")
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h: string) =>
      String.fromCharCode(parseInt(h, 16)),
    )
    .replace(/\\+/g, "")
    .trim();
}

function parseEmbedHtml(html: string): InstagramPost[] {
  const posts: InstagramPost[] = [];
  const seen = new Set<string>();

  const re =
    /\\"shortcode\\":\\"([A-Za-z0-9_-]+)\\",\\"is_video\\":(true|false),\\"dimensions\\":\{\\"height\\":\d+,\\"width\\":\d+\},\\"display_url\\":\\"((?:\\\\.|[^"\\])*)\\"/g;

  let match: RegExpExecArray | null;
  while ((match = re.exec(html)) !== null) {
    const shortcode = match[1];
    if (seen.has(shortcode)) continue;
    seen.add(shortcode);

    const image = decodeIgString(match[3]);
    if (!image.startsWith("http")) continue;

    posts.push({
      id: shortcode,
      shortcode,
      image,
      isVideo: match[2] === "true",
      href: `https://www.instagram.com/p/${shortcode}/`,
      alt: `Instagram post by ${instagramProfile.handle}`,
      caption: "",
    });
  }

  const capRe =
    /\\"shortcode\\":\\"([A-Za-z0-9_-]+)\\"[\s\S]{0,4000}?\\"text\\":\\"((?:\\\\.|[^"\\])*)\\"/g;
  const captions = new Map<string, string>();
  while ((match = capRe.exec(html)) !== null) {
    if (!captions.has(match[1])) {
      captions.set(match[1], decodeIgString(match[2]));
    }
  }

  return posts.map((post) => {
    const caption = captions.get(post.shortcode) ?? "";
    return {
      ...post,
      caption,
      alt: caption
        ? caption.slice(0, 120)
        : `Instagram post by ${instagramProfile.handle}`,
    };
  });
}

/** Latest public posts from https://www.instagram.com/aimil_animalhealth/ */
export async function fetchInstagramPosts(
  limit = 8,
): Promise<InstagramPost[]> {
  const url = `https://www.instagram.com/${instagramProfile.username}/embed/`;

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        "Accept-Language": "en-US,en;q=0.9",
        Accept: "text/html,application/xhtml+xml",
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error("[instagram] embed fetch failed", res.status);
      return [];
    }

    const html = await res.text();
    return parseEmbedHtml(html).slice(0, limit);
  } catch (error) {
    console.error("[instagram] fetch error", error);
    return [];
  }
}
