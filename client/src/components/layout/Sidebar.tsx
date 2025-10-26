export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-56 bg-white/30 backdrop-blur-lg border-r border-white/40 p-6 hidden md:flex flex-col justify-between z-40">
      <div>
        <h1 className="text-lg font-semibold text-neutral-700">
          Tria Contacts
        </h1>
      </div>
      <p className="text-xs text-neutral-400">v2.0.0</p>
    </aside>
  );
}
