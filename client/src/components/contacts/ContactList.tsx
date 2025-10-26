import { motion } from "framer-motion";
import type { Contact } from "@shared/schema";
import { ContactCard } from "./ContactCard";
import { EmptyState } from "../ui/EmptyState";

interface ContactListProps {
  contacts: Contact[];
  onToggleFavorite: (id: string) => void;
}

export function ContactList({ contacts, onToggleFavorite }: ContactListProps) {
  if (contacts.length === 0) {
    return <EmptyState />;
  }

  return (
    <motion.div
      className="grid grid-cols-1 gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {contacts.map((contact, index) => (
        <motion.div
          key={contact.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05, duration: 0.3 }}
        >
          <ContactCard contact={contact} onToggleFavorite={onToggleFavorite} />
        </motion.div>
      ))}
    </motion.div>
  );
}
