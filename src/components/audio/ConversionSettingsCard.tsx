import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sliders } from "lucide-react";
import type { Bitrate, ConversionSettings, OutputFormat } from "@/lib/api";

const FORMATS: OutputFormat[] = ["mp3", "wav", "flac", "aac", "m4a", "ogg", "aiff"];
const BITRATES: Bitrate[] = ["128k", "192k", "256k", "320k"];

interface Props {
  settings: ConversionSettings;
  onChange: (s: ConversionSettings) => void;
  disabled?: boolean;
}

export function ConversionSettingsCard({ settings, onChange, disabled }: Props) {
  return (
    <Card className="p-6 rounded-2xl border-border/60 bg-card/60 backdrop-blur">
      <div className="flex items-center gap-2 mb-4">
        <Sliders className="w-5 h-5 text-primary" />
        <Label className="text-base font-semibold">Conversion Settings</Label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
            Output Format
          </Label>
          <Select
            value={settings.format}
            onValueChange={(v) => onChange({ ...settings, format: v as OutputFormat })}
            disabled={disabled}
          >
            <SelectTrigger className="rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FORMATS.map((f) => (
                <SelectItem key={f} value={f}>
                  {f.toUpperCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground uppercase tracking-wide">
            Bitrate
          </Label>
          <Select
            value={settings.bitrate}
            onValueChange={(v) => onChange({ ...settings, bitrate: v as Bitrate })}
            disabled={disabled}
          >
            <SelectTrigger className="rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {BITRATES.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
