interface GlassContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassContainer({ children, className = "" }: GlassContainerProps) {
  return (
    <div
      className={`backdrop-blur-xl bg-white/40 border border-white/30 rounded-2xl shadow-glass p-6 ${className}`}
    >
      {children}
    </div>
  );
}
