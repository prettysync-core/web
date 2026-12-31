import { cloudinaryReady, cloudinarySrcSet, cloudinaryUrl } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

type PhotoProps = {
  /** Cloudinary public ID, for example "site/workshop-counter". */
  publicId: string;
  /** Always required. An empty string is only correct for a purely decorative image. */
  alt: string;
  /** Width divided by height, for example 16 / 9. Reserves space so nothing shifts. */
  aspect?: number;
  /** What proportion of the viewport the image occupies, for srcset selection. */
  sizes?: string;
  /** Load immediately instead of lazily. Use only for an image above the fold. */
  priority?: boolean;
  className?: string;
};

/**
 * A photo delivered from Cloudinary, resized and format converted per device.
 * Renders nothing when the cloud name is unset, so a missing configuration
 * never ships a broken image to the live site.
 */
export function Photo({
  publicId,
  alt,
  aspect = 16 / 9,
  sizes = "(min-width: 1160px) 1100px, 100vw",
  priority = false,
  className,
}: PhotoProps) {
  if (!cloudinaryReady) return null;

  const width = 1440;
  const height = Math.round(width / aspect);

  return (
    // next/image optimisation is disabled by the static export, so Cloudinary is
    // the loader instead. Width, height and lazy loading are set explicitly below.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={cloudinaryUrl(publicId, { width, height })}
      srcSet={cloudinarySrcSet(publicId, aspect)}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={cn("h-auto w-full border bg-muted object-cover", className)}
    />
  );
}
