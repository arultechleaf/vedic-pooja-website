import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import LocalImage from "@/components/common/LocalImage";

export const metadata: Metadata = { title: "Gallery" };

// Reads image files dropped into /public/gallery at build time — no external links.
function getGalleryImages(): string[] {
  const dir = path.join(process.cwd(), "public", "gallery");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp|gif|avif)$/i.test(f))
    .sort()
    .map((f) => `/gallery/${f}`);
}

export default function GalleryPage() {
  const images = getGalleryImages();
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Gallery</h1>
        <p className="section-sub">Moments from poojas and homams we have performed</p>
        {images.length === 0 ? (
          <p className="center muted">Photos coming soon. Add images to <code>public/gallery/</code>.</p>
        ) : (
          <div className="gallery">
            {images.map((src) => (
              <LocalImage key={src} src={src} alt="Pooja gallery photo" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
