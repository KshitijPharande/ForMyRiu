import fs from "fs";
import path from "path";
import HomeClient from "@/components/HomeClient";

function getPolaroidImages(): string[] {
  try {
    const dir = path.join(process.cwd(), "public", "polaroids");
    if (!fs.existsSync(dir)) return [];

    return fs
      .readdirSync(dir)
      .filter((file) => /\.(jpe?g|png|webp|avif|gif)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => `/polaroids/${file}`);
  } catch {
    return [];
  }
}

export default function Home() {
  const polaroidImages = getPolaroidImages();
  return <HomeClient polaroidImages={polaroidImages} />;
}
