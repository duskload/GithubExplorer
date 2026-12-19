import { create } from 'zustand';

type SearchState = {
  draft: string;
  setDraft: (draft: string) => void;
};

export const useSearchStore = create<SearchState>(set => ({
  draft: '',
  setDraft: draft => set({ draft }),
}));
