import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { Contact } from "@shared/schema";

interface ContactCardProps {
  contact: Contact;
  onToggleFavorite: (id: string) => void;
}

export function ContactCard({ contact, onToggleFavorite }: ContactCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="backdrop-blur-xl bg-white/40 border border-white/30 rounded-2xl p-4 flex items-center justify-between hover:scale-[1.01] transition-transform shadow-glass"
      data-testid={`card-contact-${contact.id}`}
    >
      <div className="flex items-center gap-3">
        <img
          src={contact.avatar}
          alt={contact.name}
          className="w-10 h-10 rounded-full border border-white/60"
          data-testid={`img-avatar-${contact.id}`}
        />
        <div>
          <p className="font-medium text-neutral-800" data-testid={`text-name-${contact.id}`}>
            {contact.name}
          </p>
          <p className="text-sm text-neutral-500" data-testid={`text-email-${contact.id}`}>
            {contact.email}
          </p>
          <p className="text-xs text-neutral-400" data-testid={`text-phone-${contact.id}`}>
            {contact.phone}
          </p>
        </div>
      </div>
      <Button
        onClick={() => onToggleFavorite(contact.id)}
        variant="ghost"
        size="icon"
        data-testid={`button-favorite-${contact.id}`}
        aria-label={contact.favorite ? "Unfavorite contact" : "Favorite contact"}
      >
        <Star
          className={`w-5 h-5 transition-colors ${
            contact.favorite ? "text-sky-500 fill-sky-500" : "text-neutral-400"
          }`}
        />
      </Button>
    </motion.div>
  );
}
