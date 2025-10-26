import type { Contact } from "@shared/schema";

const STORAGE_KEY = "tria-contacts";

export const saveContacts = (contacts: Contact[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
};

export const loadContacts = (): Contact[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};
