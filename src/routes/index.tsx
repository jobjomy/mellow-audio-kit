import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Download, Loader2, Sparkles } from "lucide-react";
import { UrlInputSection } from "@/components/audio/UrlInputSection";
import { UploadDropzone } from "@/components/audio/UploadDropzone";
import { ConversionSettingsCard } from "@/components/audio/ConversionSettingsCard";
import { ProcessingQueue } from "@/components/audio/ProcessingQueue";
import {
  convertFiles,
  downloadFromYouTube,
  triggerBrowserDownload,
  type ConversionSettings,
} from "@/lib/api";
import { makeId, type QueueItem, type QueueItemStatus } from "@/lib/queue";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const [urlsText, setUrlsText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [settings, setSettings] = useState<ConversionSettings>({
    format: "mp3",
    bitrate: "192k",
  });
  const [queue, setQueue] = useState<QueueItem[]>([]);
  const [processing, setProcessing] = useState(false);

  const urls = useMemo(
    () =>
      urlsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    [urlsText],
  );

  const hasWork = urls.length > 0 || files.length > 0;

  function updateItem(id: string, patch: Partial<QueueItem>) {
    setQueue((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }

  function updateGroup(ids: string[], status: QueueItemStatus, progress: number) {
    setQueue((prev) =>
      prev.map((it) => (ids.includes(it.id) ? { ...it, status, progress } : it)),
    );
  }

  async function handleRun() {
    if (!hasWork || processing) return;

    setProcessing(true);

    const ytItems: QueueItem[] = urls.map((u) => ({
      id: makeId(),
      name: u,
      source: "youtube",
      status: "queued",
      progress: 0,
    }));
    const fileItems: QueueItem[] = files.map((f) => ({
      id: makeId(),
      name: f.name,
      source: "file",
      status: "queued",
      progress: 0,
    }));
    const initial = [...ytItems, ...fileItems];
    setQueue(initial);

    let successGroups = 0;
    let failedGroups = 0;

    // YouTube batch
    if (ytItems.length > 0) {
      const ids = ytItems.map((i) => i.id);
      try {
        updateGroup(ids, "downloading", 5);
        const result = await downloadFromYouTube(urls, settings, (pct) => {
          updateGroup(ids, "downloading", Math.max(5, Math.min(95, pct)));
        });
        updateGroup(ids, "converting", 98);
        triggerBrowserDownload(result.blob, result.filename);
        updateGroup(ids, "completed", 100);
        successGroups++;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Download failed";
        setQueue((prev) =>
          prev.map((it) =>
            ids.includes(it.id) ? { ...it, status: "failed", error: message } : it,
          ),
        );
        failedGroups++;
      }
    }

    // File batch
    if (fileItems.length > 0) {
      const ids = fileItems.map((i) => i.id);
      try {
        updateGroup(ids, "converting", 5);
        const result = await convertFiles(files, settings, (pct) => {
          updateGroup(ids, "converting", Math.max(5, Math.min(98, pct)));
        });
        triggerBrowserDownload(result.blob, result.filename);
        updateGroup(ids, "completed", 100);
        successGroups++;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Conversion failed";
        setQueue((prev) =>
          prev.map((it) =>
            ids.includes(it.id) ? { ...it, status: "failed", error: message } : it,
          ),
        );
        failedGroups++;
      }
    }

    setProcessing(false);

    if (failedGroups === 0) {
      toast.success("All done — your download has started.");
    } else if (successGroups === 0) {
      toast.error("Processing failed. Check the queue for details.");
    } else {
      toast.warning("Some items failed. Check the queue for details.");
    }

    // avoid unused warning in strict TS by referencing helper
    void updateItem;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:py-16">
        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Local · Fast · Private
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Audio Downloader & Converter
          </h1>
          <p className="mt-3 text-muted-foreground text-base sm:text-lg">
            Download from YouTube or convert local audio files.
          </p>
        </header>

        <div className="space-y-6">
          <UrlInputSection value={urlsText} onChange={setUrlsText} disabled={processing} />
          <UploadDropzone files={files} onFilesChange={setFiles} disabled={processing} />
          <ConversionSettingsCard
            settings={settings}
            onChange={setSettings}
            disabled={processing}
          />
          <ProcessingQueue items={queue} />

          <div className="sticky bottom-4 pt-2">
            <Button
              size="lg"
              onClick={handleRun}
              disabled={!hasWork || processing}
              className="w-full h-14 text-base font-semibold rounded-2xl shadow-lg shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
            >
              {processing ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Processing…
                </>
              ) : (
                <>
                  <Download className="w-5 h-5 mr-2" />
                  Convert + Download
                </>
              )}
            </Button>
          </div>
        </div>

        <footer className="mt-12 text-center text-xs text-muted-foreground">
          Connects to your local backend at{" "}
          <code className="px-1.5 py-0.5 rounded bg-muted/60">http://localhost:8000</code>
        </footer>
      </div>
    </div>
  );
}
