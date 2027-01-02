import { MASKABLE_192_PNG_BASE64 } from "@/lib/brand-maskable-192";

export function GET() {
  return new Response(Buffer.from(MASKABLE_192_PNG_BASE64, "base64"), {
    headers: { "content-type": "image/png", "cache-control": "public, max-age=31536000, immutable" },
  });
}
