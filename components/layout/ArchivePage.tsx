export function ArchivePage({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="nv-lattice relative flex-1">
      <div className={`relative mx-auto px-5 py-12 ${wide ? "max-w-[1280px]" : "max-w-[1100px]"}`}>
        {children}
      </div>
    </div>
  );
}
