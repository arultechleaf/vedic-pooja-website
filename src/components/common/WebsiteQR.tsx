"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { siteConfig } from "@/config/siteConfig";

// QR code that opens the website home page when scanned. Generated locally in the browser.
export default function WebsiteQR() {
  const [dataUrl, setDataUrl] = useState("");

  useEffect(() => {
    const home = (siteConfig.siteUrl || window.location.origin).replace(/\/$/, "") + "/";
    QRCode.toDataURL(home, { width: 220, margin: 1, color: { dark: "#7c2d12", light: "#ffffff" } })
      .then(setDataUrl)
      .catch(() => setDataUrl(""));
  }, []);

  if (!dataUrl) return null;

  return (
    <div className="qr-card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dataUrl} alt="Scan to open our website" width={220} height={220} />
    </div>
  );
}
