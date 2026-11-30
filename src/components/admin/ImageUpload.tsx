import { useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";

export async function uploadImage(file: File, folder: string): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file (PNG, JPG, WebP, GIF or AVIF).");
  if (file.size > 5 * 1024 * 1024) throw new Error("That image is over 5 MB. Please use a smaller one.");
  const ext = (file.name.split(".").pop() ?? "png").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5) || "png";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type, cacheControl: "31536000" });
  if (error) throw new Error(error.message);
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl;
}

export function ImageUpload({ value, onChange, folder, label }: { value: string | null; onChange: (url: string | null) => void; folder: string; label: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);

  async function pick(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    try {
      onChange(await uploadImage(file, folder));
      toast.success("Image uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <p className="text-sm font-medium">{label}</p>
      <div className="mt-2 flex flex-wrap items-start gap-4">
        {value ? (
          <img src={value} alt="" className="h-28 w-44 rounded-[2px] border border-mist object-cover" />
        ) : (
          <div className="grid h-28 w-44 place-items-center rounded-[2px] border border-dashed border-mist text-sm text-ink-soft">No image</div>
        )}
        <div className="flex flex-col gap-2">
          <input ref={input} type="file" accept="image/*" className="sr-only" id={`img-${folder}`} onChange={(e) => void pick(e.target.files?.[0])} />
          <Button type="button" variant="secondary" disabled={busy} onClick={() => input.current?.click()}>
            <ImagePlus className="size-4" aria-hidden="true" />
            {busy ? "Uploading..." : value ? "Replace image" : "Upload image"}
          </Button>
          {value && (
            <Button type="button" variant="outline" onClick={() => onChange(null)}>
              <Trash2 className="size-4" aria-hidden="true" />
              Remove
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
