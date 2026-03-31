import { fetchFiles } from "@/hooks/fetchFiles";
import React, { useState } from "react";
import { AiFillFolder } from "react-icons/ai";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useRouter } from "next/router";
import { fetchAllFiles } from "@/hooks/fetchAllFiles";
import FileDropDown from "./FileDropDown";
import Rename from "./Rename";
import { getSubjectCode, getSubjectTheme } from "@/mock/subjectThemes";

function GetFolders({
  folderId,
  select,
}: {
  folderId: string;
  select: string;
}) {
  const [openMenu, setOpenMenu] = useState("");
  const [renameToggle, setRenameToggle] = useState("");

  const router = useRouter();
  let folderList = fetchFiles(folderId, "");
  if (select) folderList = fetchAllFiles("");

  const handleMenuToggle = (fileId: string) => {
    // Toggle the dropdown for the given file
    setRenameToggle("");
    setOpenMenu((prevOpenMenu) => (prevOpenMenu === fileId ? "" : fileId));
  };

  const folders = folderList.map((folder) => {
    // set a condition for the folders to be displayed
    let condition = folder?.isFolder && !folder?.isTrashed;
    if (select === "starred")
      condition = folder?.isFolder && folder?.isStarred && !folder?.isTrashed;
    else if (select === "trashed")
      condition = folder?.isFolder && folder?.isTrashed;

    const theme = getSubjectTheme(folder.folderName);
    const subjectCode =
      folder.folderId === "" ? getSubjectCode(folder.folderName) : null;

    return (
      condition && (
        <div
          key={folder.id}
          onDoubleClick={() => {
            select !== "trashed" && router.push("/drive/folders/" + folder.id);
          }}
          className={`relative flex cursor-alias items-center justify-between rounded-2xl p-4 transition-all ${
            subjectCode
              ? `w-[17.5rem] shadow-sm ${theme.card}`
              : "w-[13.75rem] bg-darkC2 hover:bg-darkC"
          }`}
        >
          <div className="flex items-center space-x-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
                subjectCode ? theme.icon : "bg-white text-textC"
              }`}
            >
              <AiFillFolder className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              {subjectCode && (
                <span
                  className={`mb-1 w-fit rounded-full px-2.5 py-1 text-[11px] font-semibold ${theme.pill}`}
                >
                  Module fondamental
                </span>
              )}
              <span
                className={`truncate text-sm font-medium ${
                  subjectCode ? "w-48" : "w-32"
                } text-textC`}
              >
                {folder.folderName}
              </span>
            </div>
          </div>
          <BsThreeDotsVertical
            onClick={() => handleMenuToggle(folder.id)}
            className="h-6 w-6 cursor-pointer rounded-full p-1 hover:bg-[#ccc]"
          />
          {
            /* drop down */
            openMenu === folder.id && (
              <FileDropDown
                file={folder}
                setOpenMenu={setOpenMenu}
                isFolderComp={true}
                select={select}
                folderId={folder.id}
                setRenameToggle={setRenameToggle}
              />
            )
          }
          {
            // rename toggle
            renameToggle === folder.id && (
              <Rename
                setRenameToggle={setRenameToggle}
                fileId={folder.id}
                fileName={folder.folderName}
                isFolder={folder.isFolder}
                fileExtension=""
              />
            )
          }
        </div>
      )
    );
  });

  return folders;
}

export default GetFolders;
