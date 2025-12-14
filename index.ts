// index.ts - GIF Generator without redirect (JSON response)

export interface LambdaEvent {
  rawPath?: string;
  path?: string;
}

interface GiphyImage {
  url: string;
}
interface GifObject {
  images: { original: GiphyImage };
}
interface GiphyResponse {
  data: GifObject[];
}

const GIPHY_KEY = process.env.GIPHY_API_KEY;
const GIPHY_BASE = "https://api.giphy.com/v1/gifs/search";

const jsonResp = (body: unknown, status = 200) => ({
  statusCode: status,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body)
});

export const handler = async (event: LambdaEvent) => {
  try {
    if (!GIPHY_KEY) {
      return jsonResp({ error: "Missing GIPHY_API_KEY" }, 500);
    }

    const raw = (event.rawPath || event.path || "").replace(/^\/+|\/+$/g, "");
    const parts = raw.split("/").filter(Boolean);

    if (parts[0] !== "gif-gen") {
      return jsonResp({ error: "Invalid path. Use /gif-gen/<prompt>" }, 404);
    }

    const prompt = parts.slice(1).join(" ");
    if (!prompt) return jsonResp({ error: "Missing prompt" }, 400);

    const giphyUrl =
      `${GIPHY_BASE}?api_key=${encodeURIComponent(GIPHY_KEY)}` +
      `&q=${encodeURIComponent(prompt)}&limit=1&rating=g`;

    const res = await fetch(giphyUrl);
    if (!res.ok) {
      return jsonResp({ error: "GIF API error", status: res.status }, 502);
    }

    const data: GiphyResponse = await res.json();
    const gif = data?.data?.[0]?.images?.original?.url;

    if (!gif) return jsonResp({ error: "No GIF found" }, 404);

    return jsonResp({ prompt, gif }, 200);

  } catch (err: any) {
    return jsonResp({ error: "Internal error", details: err.message }, 500);
  }
};
