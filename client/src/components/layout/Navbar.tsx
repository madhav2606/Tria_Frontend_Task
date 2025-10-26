import { Search, Plus } from "lucide-react";
import { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddClick: () => void;
}

export function Navbar({ searchQuery, onSearchChange, onAddClick }: NavbarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'n' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        onAddClick();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onAddClick]);

  return (
    <header className="sticky top-0 backdrop-blur-md bg-white/30 border-b border-white/40 flex flex-col sm:flex-row gap-3 sm:gap-0 sm:justify-between items-stretch sm:items-center p-4 z-30">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 z-10" />
        <Input
          ref={searchInputRef}
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-white/60 border-white/40 focus-visible:ring-sky-300"
          placeholder="Search contacts... (Press / to focus)"
          data-testid="input-search"
        />
      </div>
      <Button
        onClick={onAddClick}
        className="bg-sky-500 text-white border-sky-600"
        data-testid="button-add-contact"
      >
        <Plus className="w-4 h-4" />
        <span>Add Contact</span>
      </Button>
    </header>
  );
}
