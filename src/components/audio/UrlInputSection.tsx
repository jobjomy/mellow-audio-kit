import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Youtube } from "lucide-react";

interface Props {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}

export function UrlInputSection({ value, onChange, disabled }: Props) {
  const count = value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean).length;

  return (
    <Card className="p-6 rounded-2xl border-border/60 bg-card/60 backdrop-blur transition-all hover:border-border">
      <div className="flex items-center gap-2 mb-3">
        <Youtube className="w-5 h-5 text-primary" />
        <Label className="text-base font-semibold">YouTube Downloader</Label>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        Paste one or multiple URLs, or a playlist. One URL per line.
      </p>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={"https://youtube.com/watch?v=...\nhttps://youtube.com/playlist?list=..."}
        rows={6}
        className="resize-none font-mono text-sm rounded-xl"
      />
      <div className="mt-2 text-xs text-muted-foreground">
        {count} URL{count === 1 ? "" : "s"} detected
      </div>
    </Card>
  );
}
