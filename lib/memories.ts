import fs from "fs";
import path from "path";

export function getAvailableYears() {
  const galleryRoot = path.join(
    process.cwd(),
    "public",
    "gallery"
  );

  if (!fs.existsSync(galleryRoot)) {
    return [];
  }

  return fs
    .readdirSync(galleryRoot)
    .filter((folder) =>
      fs.statSync(
        path.join(galleryRoot, folder)
      ).isDirectory()
    )
    .sort((a, b) => Number(b) - Number(a));
}