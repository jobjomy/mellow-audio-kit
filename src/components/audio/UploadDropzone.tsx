import { useRef, useState, type DragEvent, type ChangeEvent } from "react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { UploadCloud, FileAudio, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  files: File[];
  onFilesChange: (files: File[]) => void;
  disabled?: boolean;
}

export function UploadDropzone({ files, onFilesChange, disabled }: Props) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function addFiles(list: FileList | null) {
    if (!list) return;
    const incoming = Array.from(list);
    const merged = [...files];
    incoming.forEach((f) => {
      if (!merged.some((m) => m.name === f.name && m.size === f.size)) merged.push(f);
    });
    onFilesChange(merged);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    addFiles(e.dataTransfer.files);
  }

  function onChange(e: ChangeEvent<HTMLInputElement>) {
    addFiles(e.target.files);
    e.target.value = "";
  }

  function remove(idx: number) {
    onFilesChange(files.filter((_, i) => i !== idx));
  }

  return (
    <Card className="p-6 rounded-2xl border-border/60 bg-card/60 backdrop-blur transition-all hover:border-border">
      <div className="flex items-center gap-2 mb-3">
        <UploadCloud className="w-5 h-5 text-primary" />
        <Label className="text-base font-semibold">Upload Audio</Label>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        className={cn(
          "relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-10 text-center cursor-pointer transition-all",
          "border-border/60 bg-background/40 hover:border-primary/60 hover:bg-primary/5",
          dragging && "border-primary bg-primary/10 scale-[1.01]",
          disabled && "opacity-50 cursor-not-allowed",
        )}
      >
        <UploadCloud className="w-10 h-10 text-muted-foreground mb-3" />
        <p className="text-sm font-medium">Drop audio files here, or click to browse</p>
        <p className="text-xs text-muted-foreground mt-1">Multiple files supported</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="audio/*,video/*"
          className="hidden"
          onChange={onChange}
          disabled={disabled}
        />
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {files.map((f, i) => (
            <div
              key={`${f.name}-${i}`}
              className="flex items-center gap-2 text-sm bg-muted/40 rounded-lg px-3 py-2"
            >
              <FileAudio className="w-4 h-4 text-primary shrink-0" />
              <span className="truncate flex-1">{f.name}</span>
              <span className="text-xs text-muted-foreground shrink-0">
                {(f.size / 1024 / 1024).toFixed(2)} MB
              </span>
              <Button
                size="icon"
                variant="ghost"
                className="h-6 w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  remove(i);
                }}
                disabled={disabled}
              >
                <X className="w-3.5 h-3.5" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
