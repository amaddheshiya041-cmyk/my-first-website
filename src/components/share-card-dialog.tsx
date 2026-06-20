import { useEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toPng } from "html-to-image";
import { Download, Loader2 } from "lucide-react";
import type { MediaItem } from "@/lib/db";

export function ShareCardDialog({
  item,
  onClose,
}: {
  item: MediaItem | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!item) {
      setDataUrl(null);
      return;
    }
    setTimeout(async () => {
      if (!ref.current) return;
      try {
        const url = await toPng(ref.current, { cacheBust: true, pixelRatio: 2 });
        setDataUrl(url);
      } catch {}
    }, 200);
  }, [item]);

  if (!item) return null;

  async function download() {
    setBusy(true);
    try {
      if (!ref.current) return;
      const url = await toPng(ref.current, { cacheBust: true, pixelRatio: 2 });
      const a = document.createElement("a");
      a.href = url;
      a.download = `${item!.title.replace(/\s+/g, "-").toLowerCase()}-cinetrack.png`;
      a.click();
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="glass max-w-md">
        <DialogHeader>
          <DialogTitle>Share card</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-3">
          <div
            ref={ref}
            className="w-80 rounded-2xl overflow-hidden border border-border"
            style={{
              background: "linear-gradient(135deg, oklch(0.18 0.05 270), oklch(0.22 0.08 320))",
            }}
          >
            {item.poster && (
              <img
                src={item.poster}
                alt=""
                crossOrigin="anonymous"
                className="w-full aspect-[2/3] object-cover"
              />
            )}
            <div className="p-4 text-white">
              <div className="text-[10px] uppercase tracking-[0.25em] opacity-70">
                CineTrack Pro
              </div>
              <div className="text-lg font-bold leading-tight mt-1">{item.title}</div>
              <div className="text-xs opacity-80 mt-0.5">
                {item.year ?? ""} · {item.industry ?? item.category.toUpperCase()}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="px-2 py-1 rounded-full bg-white/10">
                  ★ {(item.rating ?? item.tmdbRating ?? 0).toFixed(1)}
                </span>
                <span className="opacity-80 capitalize">{item.status}</span>
              </div>
            </div>
          </div>
          {dataUrl && <img src={dataUrl} alt="preview" className="hidden" />}
          <Button onClick={download} disabled={busy} className="w-full">
            {busy ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Download className="h-4 w-4 mr-2" />
            )}{" "}
            Download PNG
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
