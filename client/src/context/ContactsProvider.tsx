import { createContext, useReducer, useEffect, useState } from "react";
import type { Contact, InsertContact } from "@shared/schema";
import { getContacts, addContact, toggleFavorite } from "@/lib/fakeApi";
import toast from "react-hot-toast";

type ContactsState = {
  contacts: Contact[];
  isLoading: boolean;
};

type ContactsAction =
  | { type: "LOAD_CONTACTS"; payload: Contact[] }
  | { type: "ADD_CONTACT"; payload: Contact }
  | { type: "TOGGLE_FAVORITE"; payload: string }
  | { type: "SET_LOADING"; payload: boolean };

const contactsReducer = (state: ContactsState, action: ContactsAction): ContactsState => {
  switch (action.type) {
    case "LOAD_CONTACTS":
      return { ...state, contacts: action.payload, isLoading: false };
    case "ADD_CONTACT":
      return { ...state, contacts: [...state.contacts, action.payload] };
    case "TOGGLE_FAVORITE":
      return {
        ...state,
        contacts: state.contacts.map((c) =>
          c.id === action.payload ? { ...c, favorite: !c.favorite } : c
        ),
      };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
};

interface ContactsContextType {
  contacts: Contact[];
  isLoading: boolean;
  addNewContact: (contact: InsertContact) => Promise<void>;
  toggleContactFavorite: (id: string) => Promise<void>;
}

export const ContactsContext = createContext<ContactsContextType | undefined>(undefined);

export function ContactsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(contactsReducer, {
    contacts: [],
    isLoading: true,
  });

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      dispatch({ type: "SET_LOADING", payload: true });
      const contacts = await getContacts();
      dispatch({ type: "LOAD_CONTACTS", payload: contacts });
    } catch (error) {
      toast.error("Failed to load contacts");
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const addNewContact = async (insertContact: InsertContact) => {
    try {
      const contact = await addContact(insertContact);
      dispatch({ type: "ADD_CONTACT", payload: contact });
      toast.success(`${contact.name} added to contacts`);
    } catch (error) {
      toast.error("Failed to add contact");
    }
  };

  const toggleContactFavorite = async (id: string) => {
    const contact = state.contacts.find((c) => c.id === id);
    if (!contact) return;

    dispatch({ type: "TOGGLE_FAVORITE", payload: id });
    
    try {
      await toggleFavorite(id);
      toast.success(
        contact.favorite ? "Removed from favorites" : "Added to favorites"
      );
    } catch (error) {
      dispatch({ type: "TOGGLE_FAVORITE", payload: id });
      toast.error("Failed to update favorite");
    }
  };

  return (
    <ContactsContext.Provider
      value={{
        contacts: state.contacts,
        isLoading: state.isLoading,
        addNewContact,
        toggleContactFavorite,
      }}
    >
      {children}
    </ContactsContext.Provider>
  );
}
