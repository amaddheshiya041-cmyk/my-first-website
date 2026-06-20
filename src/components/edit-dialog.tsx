import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { putItem, type MediaItem, type Status } from "@/lib/db";
import { toast } from "sonner";

interface Props {
  item: MediaItem | null;
  onClose: () => void;
  onSaved: () => void;
}

export function EditDialog({ item, onClose, onSaved }: Props) {
  const [draft, setDraft] = useState<MediaItem | null>(null);
  useEffect(() => {
    setDraft(item);
  }, [item]);

  if (!draft) return null;

  async function save() {
    if (!draft) return;
    await putItem({ ...draft, updatedAt: Date.now() });
    toast.success("Saved");
    onSaved();
    onClose();
  }

  function onPoster(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f || !draft) return;
    const reader = new FileReader();
    reader.onload = () => setDraft({ ...draft, poster: String(reader.result) });
    reader.readAsDataURL(f);
  }

  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="glass max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit · {draft.title}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="grid gap-1.5">
            <Label>Title</Label>
            <Input
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label>Year</Label>
              <Input
                type="number"
                value={draft.year ?? ""}
                onChange={(e) =>
                  setDraft({ ...draft, year: e.target.value ? Number(e.target.value) : undefined })
                }
              />
            </div>
            <div className="grid gap-1.5">
              <Label>Industry</Label>
              <Input
                value={draft.industry ?? ""}
                onChange={(e) => setDraft({ ...draft, industry: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label>Status</Label>
              <Select
                value={draft.status}
                onValueChange={(v) => setDraft({ ...draft, status: v as Status })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="watched">Watched</SelectItem>
                  <SelectItem value="watching">Watching</SelectItem>
                  <SelectItem value="plan">Plan to Watch</SelectItem>
                  <SelectItem value="dropped">Dropped</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5">
              <Label>Your rating (0-10)</Label>
              <Input
                type="number"
                min={0}
                max={10}
                step={0.5}
                value={draft.rating ?? ""}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    rating: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
              />
            </div>
          </div>
          {draft.category !== "movie" && (
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label>Seasons</Label>
                <Input
                  type="number"
                  value={draft.seasons ?? 0}
                  onChange={(e) => setDraft({ ...draft, seasons: Number(e.target.value) })}
                />
              </div>
              <div className="grid gap-1.5">
                <Label>Episodes</Label>
                <Input
                  type="number"
                  value={draft.episodes ?? 0}
                  onChange={(e) => setDraft({ ...draft, episodes: Number(e.target.value) })}
                />
              </div>
            </div>
          )}
          <div className="grid gap-1.5">
            <Label>Genres (comma separated)</Label>
            <Input
              value={draft.genres.join(", ")}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  genres: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>
          <div className="grid gap-1.5">
            <Label>Notes</Label>
            <Textarea
              rows={3}
              value={draft.notes ?? ""}
              onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
            />
          </div>
          <div className="grid gap-1.5">
            <Label>Custom poster</Label>
            <Input type="file" accept="image/*" onChange={onPoster} />
            {draft.poster && <img src={draft.poster} alt="" className="h-32 w-auto rounded mt-1" />}
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={save}>Save</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
