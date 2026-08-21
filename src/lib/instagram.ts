import { aimilContact } from "./aimil-contact";

export const instagramProfile = {
  handle: "@aimil_animalhealth",
  username: "aimil_animalhealth",
  /** Instagram user pk for aimil_animalhealth */
  userId: "48504018376",
  href: "https://www.instagram.com/aimil_animalhealth/",
  brand: aimilContact.brand,
} as const;

export type InstagramPost = {
  id: string;
  shortcode: string;
  /** Absolute CDN URL (proxied in the UI). */
  image: string;
  alt: string;
  caption: string;
  href: string;
  isVideo: boolean;
};

const IG_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

type IgFeedItem = {
  pk?: string | number;
  code?: string;
  media_type?: number;
  caption?: { text?: string } | null;
  image_versions2?: { candidates?: { url?: string; width?: number }[] };
  carousel_media?: {
    image_versions2?: { candidates?: { url?: string; width?: number }[] };
  }[];
  video_versions?: { url?: string }[];
};

function pickBestImage(item: IgFeedItem): string | null {
  const candidates =
    item.image_versions2?.candidates ??
    item.carousel_media?.[0]?.image_versions2?.candidates ??
    [];
  if (!candidates.length) return null;
  // Prefer mid-size (~640–1080) for grid cards
  const sorted = [...candidates].sort(
    (a, b) => (b.width ?? 0) - (a.width ?? 0),
  );
  const mid =
    sorted.find((c) => (c.width ?? 0) >= 640 && (c.width ?? 0) <= 1080) ??
    sorted[0];
  return mid?.url ?? null;
}

function mapItem(item: IgFeedItem): InstagramPost | null {
  const shortcode = item.code;
  const image = pickBestImage(item);
  if (!shortcode || !image) return null;

  const caption = item.caption?.text?.trim() ?? "";
  const isVideo = item.media_type === 2;

  return {
    id: String(item.pk ?? shortcode),
    shortcode,
    image,
    isVideo,
    caption,
    href: `https://www.instagram.com/p/${shortcode}/`,
    alt: caption
      ? caption.slice(0, 120)
      : `Instagram post by ${instagramProfile.handle}`,
  };
}

async function fetchFeedPage(maxId?: string) {
  const url = new URL(
    `https://i.instagram.com/api/v1/feed/user/${instagramProfile.userId}/`,
  );
  url.searchParams.set("count", "12");
  if (maxId) url.searchParams.set("max_id", maxId);

  const res = await fetch(url.toString(), {
    headers: {
      "User-Agent": IG_UA,
      "X-IG-App-ID": "936619743392459",
      "X-ASBD-ID": "129477",
      Accept: "*/*",
      Referer: "https://www.instagram.com/",
    },
    next: { revalidate: 1800 },
  });

  if (!res.ok) {
    throw new Error(`Instagram feed HTTP ${res.status}`);
  }

  return (await res.json()) as {
    items?: IgFeedItem[];
    more_available?: boolean;
    next_max_id?: string;
  };
}

/** Latest public posts from @aimil_animalhealth (paginated feed API). */
export async function fetchInstagramPosts(
  limit = 12,
): Promise<InstagramPost[]> {
  const posts: InstagramPost[] = [];
  let maxId: string | undefined;
  let pages = 0;

  try {
    while (posts.length < limit && pages < 4) {
      const page = await fetchFeedPage(maxId);
      const items = page.items ?? [];
      for (const item of items) {
        const mapped = mapItem(item);
        if (mapped) posts.push(mapped);
        if (posts.length >= limit) break;
      }
      pages += 1;
      if (!page.more_available || !page.next_max_id) break;
      maxId = page.next_max_id;
    }
    return posts.slice(0, limit);
  } catch (error) {
    console.error("[instagram] feed fetch error", error);
    return posts;
  }
}

export function proxiedInstagramImage(cdnUrl: string) {
  return `/api/instagram/image?url=${encodeURIComponent(cdnUrl)}`;
}
