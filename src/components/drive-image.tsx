export function getDriveImageUrl(url: string) {
  const match = url.match(/(?:\/d\/|id=)([\w-]+)/);

  return match
    ? `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1600`
    : url;
}

export function DriveImage({ url, alt, caption }: { url?: string; alt?: string; caption?: string }) {
  if (!url) return <p className="renderer-error">Зображення не має URL.</p>;
  return <figure className="my-7"><div className="overflow-hidden rounded-lg border border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-900"><img src={getDriveImageUrl(url)} alt={alt ?? "Зображення до білета"} className="max-h-[32rem] w-full object-contain" /></div>{caption && <figcaption className="mt-2 text-center text-sm text-stone-500">{caption}</figcaption>}<a href={url} target="_blank" rel="noreferrer" className="mt-2 inline-block font-sans text-xs text-teal-700 underline underline-offset-2 dark:text-teal-300">Відкрити зображення окремо</a></figure>;
}
