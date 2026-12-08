"use client";

import { Maximize2 } from "lucide-react";
import { useState } from "react";
import { getDriveImageUrl } from "@/components/drive-image";

export function MicroprepImage({ url, onZoom }: { url: string; onZoom: () => void }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="microprep-image-error">Зображення недоступне. Перевірте доступ у Google Drive.</div>;
  return <button className="microprep-image" onClick={onZoom} aria-label="Збільшити зображення"><img src={getDriveImageUrl(url)} alt="" onError={() => setFailed(true)} /><span><Maximize2 size={17} />Збільшити</span></button>;
}

export function ImageDialog({ url, onClose }: { url: string; onClose: () => void }) {
  return <div className="image-dialog" role="dialog" aria-modal="true" aria-label="Збільшене зображення" onClick={onClose}><button className="image-dialog-close" onClick={onClose}>Закрити</button><img src={getDriveImageUrl(url)} alt="" onClick={(event) => event.stopPropagation()} /></div>;
}
