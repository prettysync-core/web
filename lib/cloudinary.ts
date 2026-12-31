/*
 * Cloudinary image delivery.
 *
 * This site is a static export, so next/image optimisation is turned off
 * (see next.config.ts). Any photo committed to public/ therefore ships at
 * full weight, which is the fastest way to lose the mobile performance
 * target. Photos go through Cloudinary instead: uploaded once, then
 * delivered resized, converted and cached by their CDN.
 *
 * Set NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME in .env.local and in the deploy
 * workflow. The cloud name is not a secret, it appears in every image URL.
 * Find it on the Cloudinary dashboard, top left, under Product Environment.
 *
 * Transformation syntax: components are separated by forward slashes and
 * parameters inside a component by commas, ordered alphabetically.
 * Format and quality must be their own components: f_auto/q_auto, never
 * f_auto,q_auto.
 */

const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "";

export const cloudinaryReady = cloudName.length > 0;

/** Widths we generate for srcset. Covers a 360px phone up to a large desktop. */
export const photoWidths = [480, 768, 1024, 1440, 1920] as const;

type UrlOptions = {
  /** Target width in pixels. c_limit only scales down, so it never upscales. */
  width: number;
  /** Optional fixed height. Switches the crop to c_fill with smart gravity. */
  height?: number;
};

export function cloudinaryUrl(publicId: string, { width, height }: UrlOptions): string {
  if (!cloudinaryReady) return "";
  const crop = height
    ? `c_fill,g_auto,h_${height},w_${width}`
    : `c_limit,w_${width}`;
  return `https://res.cloudinary.com/${cloudName}/image/upload/${crop}/f_auto/q_auto/${publicId}`;
}

export function cloudinarySrcSet(publicId: string, aspect?: number): string {
  if (!cloudinaryReady) return "";
  return photoWidths
    .map((width) => {
      const height = aspect ? Math.round(width / aspect) : undefined;
      return `${cloudinaryUrl(publicId, { width, height })} ${width}w`;
    })
    .join(", ");
}
