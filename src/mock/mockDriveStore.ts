import { useSyncExternalStore } from "react";
import { initialDriveItems, mockUser, type MockDriveItem } from "./mockDriveData";

type DriveSnapshot = {
  items: MockDriveItem[];
};

let snapshot: DriveSnapshot = {
  items: initialDriveItems,
};

const listeners = new Set<() => void>();

const emitChange = () => {
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => snapshot;

const createId = (prefix: string) =>
  `${prefix}-${Math.random().toString(36).slice(2, 10)}`;

const getFileExtension = (fileName: string) =>
  fileName.split(".").pop()?.toLowerCase() || "any";

const collectNestedIds = (items: MockDriveItem[], folderId: string): string[] => {
  const children = items.filter((item) => item.folderId === folderId);
  return children.flatMap((item) =>
    item.isFolder ? [item.id, ...collectNestedIds(items, item.id)] : [item.id],
  );
};

const updateItems = (updater: (items: MockDriveItem[]) => MockDriveItem[]) => {
  snapshot = {
    ...snapshot,
    items: updater(snapshot.items),
  };
  emitChange();
};

export const useDriveItems = () =>
  useSyncExternalStore(subscribe, () => getSnapshot().items, () => getSnapshot().items);

export const useDriveFolderName = (folderId: string) => {
  const items = useDriveItems();
  return items.find((item) => item.id === folderId && item.isFolder)?.folderName || "";
};

export const addFiles = (
  fileLink: string,
  fileName: string,
  folderId: string,
  userEmail = mockUser.email,
) => {
  updateItems((items) => [
    {
      id: createId("file"),
      folderName: "",
      isFolder: false,
      fileLink,
      fileName,
      isStarred: false,
      isTrashed: false,
      fileExtension: getFileExtension(fileName),
      folderId,
      userEmail,
    },
    ...items,
  ]);
};

export const addFolder = (payload: payloadProps & { folderId?: string; userEmail?: string }) => {
  const folderName = payload.folderName?.trim() || "Untitled folder";
  updateItems((items) => [
    {
      id: createId("folder"),
      folderName,
      isFolder: true,
      fileLink: "",
      fileName: "",
      isStarred: false,
      isTrashed: false,
      fileExtension: "",
      folderId: payload.folderId || "",
      userEmail: payload.userEmail || mockUser.email,
    },
    ...items,
  ]);
};

export const renameFile = (fileId: string, newName: string, isFolder: boolean) => {
  updateItems((items) =>
    items.map((item) =>
      item.id === fileId
        ? {
            ...item,
            ...(isFolder ? { folderName: newName } : { fileName: newName }),
          }
        : item,
    ),
  );
};

export const starFile = (fileId: string, isStarred: boolean) => {
  updateItems((items) =>
    items.map((item) =>
      item.id === fileId && !item.isTrashed
        ? {
            ...item,
            isStarred,
          }
        : item,
    ),
  );
};

export const trashFile = (fileId: string, isTrashed: boolean) => {
  updateItems((items) => {
    const nestedIds = collectNestedIds(items, fileId);
    const affectedIds = new Set([fileId, ...nestedIds]);
    return items.map((item) =>
      affectedIds.has(item.id)
        ? {
            ...item,
            isTrashed,
            isStarred: isTrashed ? false : item.isStarred,
          }
        : item,
    );
  });
};

export const deleteFile = (fileId: string, isFolder: boolean) => {
  updateItems((items) => {
    if (!isFolder) {
      return items.filter((item) => item.id !== fileId);
    }
    const nestedIds = collectNestedIds(items, fileId);
    const affectedIds = new Set([fileId, ...nestedIds]);
    return items.filter((item) => !affectedIds.has(item.id));
  });
};
