import React from "react";
import { useRouter } from "next/router";
import GetFolders from "@/components/GetFolders";
import GetFiles from "@/components/GetFiles";
import Head from "next/head";
import FileHeader from "@/components/FileHeader";
import Image from "next/image";
import { fetchFiles } from "@/hooks/fetchFiles";
import { fetchAllFiles } from "@/hooks/fetchAllFiles";

function Folder() {
  const router = useRouter();
  const { Folder } = router.query;
  const currentFolderId = typeof Folder?.[1] === "string" ? Folder[1] : "";
  const list = fetchFiles(currentFolderId, "");
  const allItems = fetchAllFiles("");
  const currentFolder = allItems.find(
    (item) => item.id === currentFolderId && item.isFolder,
  );
  const hasFolders = list.some((item) => item.isFolder && !item.isTrashed);
  const hasFiles = list.some((item) => !item.isFolder && !item.isTrashed);

  return (
    <>
      <Head>
        <title>My Drive - Google Drive</title>
        <meta name="description" content="This is a google drive clone!" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div>
        <FileHeader headerName={currentFolder?.folderName || "Folder"} />
        <div className="h-[75vh] w-full overflow-y-auto p-5">
          {hasFiles || hasFolders ? (
            <>
              {hasFolders && (
                <div className="mb-5 flex flex-col space-y-4">
                  <h2>Folders</h2>
                  <div className="flex flex-wrap justify-start gap-x-3 gap-y-5 text-textC">
                    <GetFolders folderId={currentFolderId} select={""} />
                  </div>
                </div>
              )}
              {hasFiles && (
                <div className="mb-5 flex flex-col space-y-4">
                  <h2>Files</h2>
                  <div className="flex flex-wrap justify-start gap-x-3 gap-y-5 text-textC">
                    <GetFiles folderId={currentFolderId} select={""} />
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center">
              <Image
                draggable={false}
                src="/empty_state_folder.png"
                width={500}
                height={500}
                alt="empty-state"
                className="w-full max-w-md object-cover object-center opacity-75"
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Folder;
