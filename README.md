

## Photos and video

The site is a static export, so `next/image` optimisation is off and anything
committed to `public/` ships at full weight. Photos go through Cloudinary
instead.

1. Upload the image to Cloudinary and note its public ID.
2. Add your cloud name to `.env.local`:

   ```
   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
   ```

   Find it on the Cloudinary dashboard, top left, under Product Environment.
   It is not a secret, it appears in every image URL. For deploys, set it as a
   repository variable named `CLOUDINARY_CLOUD_NAME` under Settings, Secrets
   and variables, Actions, Variables.

3. Use the `Photo` primitive:

   ```tsx
   <Photo publicId="site/workshop-counter" alt="Parts counter in a service workshop" aspect={16 / 9} />
   ```

Cloudinary resizes per device, converts to WebP or AVIF where supported, and
serves from its CDN. `Photo` renders nothing when the cloud name is unset, so a
missing configuration never ships a broken image.

Logos, icons and the social share images stay in the repo. They are small, and
they must load even if Cloudinary is unreachable.
