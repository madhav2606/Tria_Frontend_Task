import type { Contact } from "@shared/schema";

export const seedContacts = (): Contact[] => {
  return [
    {
      id: "1",
      name: "Alice Johnson",
      email: "alice@icloud.com",
      phone: "+1 555 238 8821",
      avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Alice",
      favorite: true,
    },
    {
      id: "2",
      name: "Rahul Mehta",
      email: "rahul@gmail.com",
      phone: "+91 98972 33822",
      avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Rahul",
      favorite: false,
    },
  ];
};
