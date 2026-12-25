import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ImagePlus, X } from "lucide-react";

export type ArchivePhoto = {
  id: string;
  sectionId: string;
  dataUrl: string;
  caption: string;
};

type PhotoContextValue = {
  photos: ArchivePhoto[];
  notice: string | null;
  addFiles: (sectionId: string, files: FileList | File[]) => Promise<void>;
  updateCaption: (id: string, caption: string) => void;
  removePhoto: (id: string) => void;
  openPhoto: (photo: ArchivePhoto) => void;
};

const PhotoContext = createContext<PhotoContextValue | null>(null);
const STORAGE_KEY = "seminole-encyclopedia-photos-v1";
const MAX_EDGE = 1200;

function usePhotos(): PhotoContextValue {
  const value = useContext(PhotoContext);
  if (!value) throw new Error("Photo rail is outside the encyclopedia.");
  return value;
}

async function compressImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Could not prepare that image.");
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.72);
}

function loadStored(): ArchivePhoto[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is ArchivePhoto => {
      if (!item || typeof item !== "object") return false;
      const photo = item as Partial<ArchivePhoto>;
      return (
        typeof photo.id === "string" &&
        typeof photo.sectionId === "string" &&
        typeof photo.dataUrl === "string" &&
        photo.dataUrl.startsWith("data:image/") &&
        typeof photo.caption === "string"
      );
    });
  } catch {
    return [];
  }
}

export function PhotoProvider({ children }: { children: ReactNode }) {
  const [photos, setPhotos] = useState<ArchivePhoto[]>([]);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<ArchivePhoto | null>(null);

  useEffect(() => {
    setPhotos(loadStored());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
      setNotice(null);
    } catch {
      setNotice("This browser is full. Remove a photograph or use a smaller image.");
    }
  }, [photos, ready]);

  const addFiles = useCallback(async (sectionId: string, files: FileList | File[]) => {
    const list = Array.from(files).filter((file) => file.type.startsWith("image/"));
    if (list.length === 0) {
      setNotice("Choose an image file (JPG, PNG, or WEBP).");
      return;
    }
    try {
      const next: ArchivePhoto[] = [];
      for (const file of list) {
        const dataUrl = await compressImage(file);
        next.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          sectionId,
          dataUrl,
          caption: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
        });
      }
      setPhotos((current) => [...current, ...next]);
      setNotice(null);
    } catch {
      setNotice("That image could not be added. Try a different file.");
    }
  }, []);

  const updateCaption = useCallback((id: string, caption: string) => {
    setPhotos((current) =>
      current.map((photo) => (photo.id === id ? { ...photo, caption } : photo)),
    );
  }, []);

  const removePhoto = useCallback((id: string) => {
    setPhotos((current) => current.filter((photo) => photo.id !== id));
    setLightbox((current) => (current?.id === id ? null : current));
  }, []);

  const openPhoto = useCallback((photo: ArchivePhoto) => {
    setLightbox(photo);
  }, []);

  const value = useMemo(
    () => ({ photos, notice, addFiles, updateCaption, removePhoto, openPhoto }),
    [photos, notice, addFiles, updateCaption, removePhoto, openPhoto],
  );

  return (
    <PhotoContext.Provider value={value}>
      {children}
      {lightbox ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph">
          <button className="lightbox-backdrop" aria-label="Close photograph" onClick={() => setLightbox(null)} />
          <figure className="lightbox-card">
            <img src={lightbox.dataUrl} alt={lightbox.caption || "Section photograph"} />
            <figcaption>
              <span>{lightbox.caption || "Untitled photograph"}</span>
              <button className="btn-mini" onClick={() => setLightbox(null)}>
                Close
              </button>
            </figcaption>
          </figure>
        </div>
      ) : null}
    </PhotoContext.Provider>
  );
}

export function PhotoRail({ sectionId }: { sectionId: string }) {
  const { photos, notice, addFiles, updateCaption, removePhoto, openPhoto } = usePhotos();
  const mine = photos.filter((photo) => photo.sectionId === sectionId);

  return (
    <div className="photo-rail" data-search-ignore="">
      <div className="photo-rail-head">
        <span>Section photographs</span>
        <label className="upload-btn">
          <ImagePlus aria-hidden="true" />
          Add a picture
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(event) => {
              const files = event.target.files;
              if (files && files.length > 0) void addFiles(sectionId, files);
              event.target.value = "";
            }}
          />
        </label>
      </div>
      {mine.length === 0 ? null : (
        <ul className="photo-grid">
          {mine.map((photo) => (
            <li key={photo.id}>
              <button className="photo-thumb" onClick={() => openPhoto(photo)} type="button">
                <img src={photo.dataUrl} alt={photo.caption || "Uploaded section photograph"} />
              </button>
              <input
                className="caption-input"
                value={photo.caption}
                aria-label="Photograph caption"
                onChange={(event) => updateCaption(photo.id, event.target.value)}
              />
              <button className="photo-remove" type="button" onClick={() => removePhoto(photo.id)}>
                <X aria-hidden="true" />
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function PhotoNotice() {
  const { notice } = usePhotos();
  if (!notice) return null;
  return <p className="photo-notice">{notice}</p>;
}
