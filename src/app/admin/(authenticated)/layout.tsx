export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-brand-sky/15 text-brand-black font-sans selection:bg-brand-lime selection:text-brand-black flex flex-col">
      <main className="flex-1 relative z-10 min-w-0 p-4 md:p-10 overflow-x-hidden pb-24 max-w-7xl w-full mx-auto">
        {children}
      </main>
    </div>
  );
}
