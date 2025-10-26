import { UserX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <UserX className="w-16 h-16 text-neutral-300 mb-4" data-testid="icon-empty-state" />
      <p className="text-sm text-neutral-400" data-testid="text-empty-title">
        No contacts found
      </p>
      <p className="text-xs text-neutral-400 mt-1" data-testid="text-empty-description">
        Try adjusting your search or add a new contact
      </p>
    </div>
  );
}
