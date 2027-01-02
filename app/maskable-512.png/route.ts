import { MASKABLE_512_PNG_BASE64 } from "@/lib/brand-maskable-512";

export function GET() {
  return new Response(Buffer.from(MASKABLE_512_PNG_BASE64, "base64"), {
    headers: { "content-type": "image/png", "cache-control": "public, max-age=31536000, immutable" },
  });
}
