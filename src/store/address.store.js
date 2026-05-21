import { create } from "zustand";
import { addresses } from "../data/address.js";

const useAddressStore = create((set) => ({
  addressMap: [...addresses],

  getAddressesByContact: (contactId) => (state) =>
    state.addressMap[contactId] || [],

  addAddress: (contactId, payload) =>
    set((state) => ({
      addressMap: {
        ...state.addressMap,
        [contactId]: [
          ...(state.addressMap[contactId] || []),
          { ...payload, id: Date.now() },
        ],
      },
    })),

  deleteAddress: (contactId, addressId) =>
    set((state) => ({
      addressMap: {
        ...state.addressMap,
        [contactId]: state.addressMap[contactId].filter(
          (a) => a.id !== addressId,
        ),
      },
    })),

  updateAddress: (contactId, payload) =>
    set((state) => ({
      addressMap: {
        ...state.addressMap,
        [contactId]: state.addressMap[contactId].map((a) =>
          a.id === payload.id ? { ...a, ...payload } : a,
        ),
      },
    })),
}));

export { useAddressStore };
