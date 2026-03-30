import { create } from "zustand";

interface PendingFilesState {
  filesByCartItemId: Record<string, File[]>;
  setFiles: (cartItemId: string, files: File[]) => void;
  getFiles: (cartItemId: string) => File[] | undefined;
  removeFiles: (cartItemId: string) => void;
  getAllPending: () => Array<{ cartItemId: string; files: File[] }>;
}

export const usePendingFilesStore = create<PendingFilesState>((set, get) => ({
  filesByCartItemId: {},
  setFiles: (cartItemId, files) =>
    set((state) => ({
      filesByCartItemId: { ...state.filesByCartItemId, [cartItemId]: files },
    })),
  getFiles: (cartItemId) => get().filesByCartItemId[cartItemId],
  removeFiles: (cartItemId) =>
    set((state) => {
      const { [cartItemId]: _, ...rest } = state.filesByCartItemId;
      return { filesByCartItemId: rest };
    }),
  getAllPending: () =>
    Object.entries(get().filesByCartItemId).map(([cartItemId, files]) => ({
      cartItemId,
      files,
    })),
}));
