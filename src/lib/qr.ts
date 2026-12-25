import QRCode from "qrcode";

export interface QrSvgData {
  viewBox: string;
  path: string;
  size: number;
  encodedUrl: string;
}

/**
 * Generates an inline SVG path for a URL using the local `qrcode` package.
 * Runs server-side so zero QR generator JS is shipped to the browser,
 * and derives directly from the validated `GOOGLE_PLAY_URL`.
 */
export function generateQrSvgData(url: string, margin = 4): QrSvgData {
  const qr = QRCode.create(url, { errorCorrectionLevel: "M" });
  const moduleCount = qr.modules.size;
  const totalSize = moduleCount + margin * 2;
  const parts: string[] = [];

  for (let row = 0; row < moduleCount; row++) {
    for (let col = 0; col < moduleCount; col++) {
      if (qr.modules.get(row, col)) {
        const x = col + margin;
        const y = row + margin;
        parts.push(`M${x} ${y}h1v1h-1z`);
      }
    }
  }

  return {
    viewBox: `0 0 ${totalSize} ${totalSize}`,
    path: parts.join(""),
    size: totalSize,
    encodedUrl: url,
  };
}
