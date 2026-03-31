import { useDriveItems } from "@/mock/mockDriveStore";

export const fetchAllFiles = (userEmail: string) => {
  return useDriveItems();
};
