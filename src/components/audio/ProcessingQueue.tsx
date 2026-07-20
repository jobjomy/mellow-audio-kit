import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ListChecks, CheckCircle2, XCircle, Loader2, Clock } from "lucide-react";
import type { QueueItem, QueueItemStatus } from "@/lib/queue";
import { cn } from "@/lib/utils";

interface Props {
  items: QueueItem[];
}

const STATUS_LABEL: Record<QueueItemStatus, string> = {
  queued: "Queued",
  downloading: "Downloading",
  converting: "Converting",
  completed: "Completed",
  failed: "Failed",
};

function StatusIcon({ status }: { status: QueueItemStatus }) {
  if (status === "completed") return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
  if (status === "failed") return <XCircle className="w-4 h-4 text-destructive" />;
  if (status === "queued") return <Clock className="w-4 h-4 text-muted-foreground" />;
  return <Loader2 className="w-4 h-4 text-primary animate-spin" />;
}

export function ProcessingQueue({ items }: Props) {
  const total = items.length;
  const completed = items.filter((i) => i.status === "completed").length;
  const failed = items.filter((i) => i.status === "failed").length;
  const remaining = total - completed - failed;

  return (
    <Card className="p-6 rounded-2xl border-border/60 bg-card/60 backdrop-blur">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <ListChecks className="w-5 h-5 text-primary" />
          <Label className="text-base font-semibold">Processing Queue</Label>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Badge variant="secondary" className="rounded-full">
            Total {total}
          </Badge>
          <Badge className="rounded-full bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/20">
            Done {completed}
          </Badge>
          <Badge className="rounded-full bg-destructive/15 text-destructive hover:bg-destructive/20">
            Failed {failed}
          </Badge>
          <Badge variant="outline" className="rounded-full">
            Remaining {remaining}
          </Badge>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="text-center text-sm text-muted-foreground py-10 border border-dashed border-border/50 rounded-xl">
          No files in queue yet. Add URLs or upload files above.
        </div>
      ) : (
        <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
          {items.map((item) => (
            <div
              key={item.id}
              className={cn(
                "rounded-xl border border-border/50 bg-background/40 px-4 py-3 transition-all",
                item.status === "completed" && "border-emerald-500/30 bg-emerald-500/5",
                item.status === "failed" && "border-destructive/30 bg-destructive/5",
              )}
            >
              <div className="flex items-center gap-3">
                <StatusIcon status={item.status} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium truncate">{item.name}</span>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {STATUS_LABEL[item.status]}
                    </span>
                  </div>
                  {item.status !== "queued" && (
                    <Progress value={item.progress} className="h-1.5 mt-2" />
                  )}
                  {item.error && (
                    <p className="text-xs text-destructive mt-1 truncate">{item.error}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
