import Link from "next/link";

export default function NotFound() {
  return (
    <div className="nv-lattice flex flex-1 flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-600">Missing record</p>
      <h1 className="mt-3 text-[2rem] font-medium">this page is not in the vault yet</h1>
      <p className="mt-2 max-w-md text-[14px] text-zinc-500">
        the rest of the archive still works. head back to the database, or open a tool from browse.
      </p>
      <Link href="/" className="mt-8 rounded-full bg-zinc-100 px-4 py-2 text-[12px] uppercase tracking-widest text-zinc-950">
        go home
      </Link>
    </div>
  );
}
