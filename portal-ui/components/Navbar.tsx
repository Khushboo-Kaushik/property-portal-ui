import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4">
      <div className="flex gap-6">
        <Link href="/">Home</Link>

        <Link href="/estimator">
          Property Estimator
        </Link>

        <Link href="/market-analysis">
          Market Analysis
        </Link>
      </div>
    </nav>
  );
}