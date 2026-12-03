import Link from "next/link";

export default function NotFound() { return <main className="page-shell"><div className="empty-state"><h1>Білет не знайдено</h1><p className="mt-2">Можливо, його було переміщено або видалено.</p><Link href="/" className="mt-5 inline-block underline underline-offset-4">Повернутися до каталогу</Link></div></main>; }
