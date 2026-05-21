import { create } from "zustand";
import { contact } from "../data/contact.js";

const generateNextId = () => {
  const lastIndex = contact.length - 1;
  const temp = contact[lastIndex].id + 1;
  return temp;
};

const useContactList = create((set) => ({
  contactList: [...contact],

  addedContact: (payload) =>
    set((state) => ({
      contactList: [...state.contactList, { ...payload, id: generateNextId() }],
    })),

  deleteContact: (id) =>
    set((state) => ({
      contactList: state.contactList.filter((el) => el.id !== id),
    })),

  updateContact: (payload) =>
    set((state) => ({
      contactList: state.contactList.map((el) =>
        el.id === payload.id ? { ...el, ...payload } : el,
      ),
    })),
}));

export { useContactList };
