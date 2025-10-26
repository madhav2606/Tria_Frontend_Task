import { useState, useMemo } from "react";
import { Toaster } from "react-hot-toast";
import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";
import { GlassContainer } from "@/components/layout/GlassContainer";
import { ContactList } from "@/components/contacts/ContactList";
import { ContactFormModal } from "@/components/contacts/ContactFormModal";
import { Loader } from "@/components/Loader";
import { useContacts } from "@/hooks/useContacts";
import type { InsertContact } from "@shared/schema";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { contacts, isLoading, addNewContact, toggleContactFavorite } = useContacts();

  const handleAddContact = async (contact: InsertContact) => {
    await addNewContact(contact);
    setIsModalOpen(false);
  };

  const handleToggleFavorite = async (id: string) => {
    await toggleContactFavorite(id);
  };

  const filteredContacts = useMemo(() => {
    if (!searchQuery.trim()) return contacts;
    
    const query = searchQuery.toLowerCase();
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(query)
    );
  }, [contacts, searchQuery]);

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      
      <div className="flex-1 flex flex-col md:ml-56">
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddClick={() => setIsModalOpen(true)}
        />

        <main className="flex-1 p-6">
          <GlassContainer>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-1">
                My Contacts
              </h2>
              <p className="text-sm text-neutral-500">
                Manage and organize your contacts
              </p>
            </div>

            {isLoading ? (
              <Loader />
            ) : (
              <ContactList
                contacts={filteredContacts}
                onToggleFavorite={handleToggleFavorite}
              />
            )}
          </GlassContainer>
        </main>
      </div>

      <ContactFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddContact}
      />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '1rem',
            color: '#404040',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.04)',
          },
        }}
      />
    </div>
  );
}
