import { useDriveItems } from "@/mock/mockDriveStore";

export const fetchFiles = (folderId: string, userEmail: string) => {
  const items = useDriveItems();
  return items.filter((item) => item.folderId === folderId);
};
