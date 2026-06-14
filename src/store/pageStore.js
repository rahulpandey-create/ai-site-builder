import { create } from "zustand";
import { defaultPage } from "../schemas/defaultPage";

export const usePageStore = create((set) => ({
  page: defaultPage,

  setPage: (page) =>
    set({
      page,
    }),
}));