import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold mb-4">Лабораторна робота 9</h1>
      <Link href="/candidates" className="inline-block rounded-lg bg-sky-500 px-4 py-2 text-white hover:bg-sky-600">
        Назад
      </Link>
    </main>
  );
}
