import axios from "axios";

export const API_BASE_URL = "http://localhost:8000";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 0,
});

export type OutputFormat = "mp3" | "wav" | "flac" | "aac" | "m4a" | "ogg" | "aiff";
export type Bitrate = "128k" | "192k" | "256k" | "320k";

export interface ConversionSettings {
  format: OutputFormat;
  bitrate: Bitrate;
}

/**
 * POST /download
 * Body: { urls: string[], format, bitrate }
 * Returns: file blob (single audio) or ZIP blob (multiple).
 */
export async function downloadFromYouTube(
  urls: string[],
  settings: ConversionSettings,
  onProgress?: (pct: number) => void,
) {
  const response = await api.post(
    "/download",
    { urls, format: settings.format, bitrate: settings.bitrate },
    {
      responseType: "blob",
      onDownloadProgress: (e) => {
        if (e.total && onProgress) onProgress(Math.round((e.loaded / e.total) * 100));
      },
    },
  );
  return extractBlob(response);
}

/**
 * POST /convert
 * multipart/form-data with files + format + bitrate
 * Returns: file blob or ZIP blob.
 */
export async function convertFiles(
  files: File[],
  settings: ConversionSettings,
  onProgress?: (pct: number) => void,
) {
  const form = new FormData();
  files.forEach((f) => form.append("files", f, f.name));
  form.append("format", settings.format);
  form.append("bitrate", settings.bitrate);

  const response = await api.post("/convert", form, {
    responseType: "blob",
    onUploadProgress: (e) => {
      if (e.total && onProgress) onProgress(Math.round((e.loaded / e.total) * 50));
    },
    onDownloadProgress: (e) => {
      if (e.total && onProgress) onProgress(50 + Math.round((e.loaded / e.total) * 50));
    },
  });
  return extractBlob(response);
}

function extractBlob(response: {
  data: Blob;
  headers: Record<string, string> | { [k: string]: unknown };
}) {
  const headers = response.headers as Record<string, string>;
  const disposition = headers["content-disposition"] || headers["Content-Disposition"] || "";
  const contentType = headers["content-type"] || headers["Content-Type"] || "";
  const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(disposition);
  const filename =
    (match && decodeURIComponent(match[1])) ||
    (contentType.includes("zip") ? "audio.zip" : "audio-output");
  return { blob: response.data, filename, contentType };
}

export function triggerBrowserDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
