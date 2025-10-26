import { loadContacts, saveContacts } from "./storage";
import { seedContacts } from "./seed";
import type { Contact, InsertContact } from "@shared/schema";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getContacts = async (): Promise<Contact[]> => {
  await delay(400);
  
  const existing = loadContacts();
  if (existing.length === 0) {
    const seeded = seedContacts();
    saveContacts(seeded);
    return seeded;
  }
  
  return existing;
};

export const addContact = async (insertContact: InsertContact): Promise<Contact> => {
  await delay(400);
  
  const contacts = loadContacts();
  const newContact: Contact = {
    ...insertContact,
    id: crypto.randomUUID(),
  };
  
  const updated = [...contacts, newContact];
  saveContacts(updated);
  
  return newContact;
};

export const toggleFavorite = async (id: string): Promise<Contact[]> => {
  await delay(400);
  
  const contacts = loadContacts();
  const updated = contacts.map((c) =>
    c.id === id ? { ...c, favorite: !c.favorite } : c
  );
  
  saveContacts(updated);
  
  return updated;
};
