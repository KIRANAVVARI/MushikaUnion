import fs from "fs";
import path from "path";

export function getGalleryData() {
  const galleryRoot = path.join(
    process.cwd(),
    "public",
    "gallery"
  );

  if (!fs.existsSync(galleryRoot)) {
    return {};
  }

  const years = fs
  .readdirSync(galleryRoot)
  .filter((item) =>
    fs.statSync(path.join(galleryRoot, item)).isDirectory()
  )
  .sort((a, b) => Number(b) - Number(a));

  const data: Record<string, string[]> = {};

  years.forEach((year) => {
    const yearPath = path.join(galleryRoot, year);

    const images = fs
      .readdirSync(yearPath)
      .filter((file) =>
        /\.(jpg|jpeg|png|webp)$/i.test(file)
      )
      .map((file) => `/gallery/${year}/${file}`);

    data[year] = images;
  });

  return data;
}