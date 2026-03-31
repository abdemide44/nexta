import {
  addFiles as addMockFile,
  addFolder as addMockFolder,
  deleteFile as deleteMockFile,
  renameFile as renameMockFile,
  starFile as starMockFile,
  trashFile as trashMockFile,
} from "@/mock/mockDriveStore";

export const addFiles = (
  fileLink: string,
  fileName: string,
  folderId: string,
  userEmail: string,
) => {
  addMockFile(fileLink, fileName, folderId, userEmail);
};

export const addFolder = (payload: payloadProps) => {
  addMockFolder(payload);
};

export const renameFile = async (
  fileId: string,
  newName: string,
  isFolder: boolean,
) => {
  renameMockFile(fileId, newName, isFolder);
};

export const starFile = async (fileId: string, isStarred: boolean) => {
  starMockFile(fileId, isStarred);
};

export const trashFile = async (fileId: string, isTrashed: boolean) => {
  trashMockFile(fileId, isTrashed);
};

export const deleteFile = async (fileId: string, isFolder: boolean) => {
  deleteMockFile(fileId, isFolder);
};
