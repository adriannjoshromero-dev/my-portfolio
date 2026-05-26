import { statSync } from "fs";
import path from "path";

/** Bust Next.js Image / browser cache when a file under public/ is replaced. */
function publicAssetUrl(publicPath: string): string {
  const filePath = path.join(
    process.cwd(),
    "public",
    publicPath.replace(/^\//, ""),
  );

  try {
    const { mtimeMs } = statSync(filePath);
    return `${publicPath}?v=${Math.floor(mtimeMs)}`;
  } catch {
    return publicPath;
  }
}

const SCENERY_PHOTOS = Array.from({ length: 6 }, (_, i) =>
  publicAssetUrl(`/scenery/ph/scene${i + 1}.jpg`),
);

export async function getHomeData() {
  return {
    photos: SCENERY_PHOTOS,
    avatarUrl: publicAssetUrl("/avatar/me.png"),
    devUrl: publicAssetUrl("/avatar/dev.jfif"),
  };
}
