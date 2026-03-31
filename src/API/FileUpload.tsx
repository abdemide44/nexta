import type { Dispatch, SetStateAction } from "react";
import { addFiles } from "@/API/Firestore";
import { mockUser } from "@/mock/mockDriveData";

const fileUpload = (
  file: File,
  setProgress: Dispatch<SetStateAction<number[]>>,
  parentId: string,
  uploadIndex: number,
) => {
  const objectUrl = URL.createObjectURL(file);
  let progressValue = 0;

  const intervalId = window.setInterval(() => {
    progressValue = Math.min(progressValue + 25, 100);

    setProgress((prev) =>
      prev.map((value, index) => (index === uploadIndex ? progressValue : value)),
    );

    if (progressValue === 100) {
      window.clearInterval(intervalId);
      addFiles(objectUrl, file.name, parentId, mockUser.email);
    }
  }, 140);
};

export default fileUpload;
