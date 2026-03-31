import Head from "next/head";
import GetFiles from "@/components/GetFiles";
import GetFolders from "@/components/GetFolders";
import FileHeader from "@/components/FileHeader";
import Image from "next/image";
import { fetchFiles } from "@/hooks/fetchFiles";

export default function Index() {
  const list = fetchFiles("", "");
  const hasFolders = list.some(
    (item) => item.isFolder && item.isStarred && !item.isTrashed,
  );
  const hasFiles = list.some(
    (item) => !item.isFolder && item.isStarred && !item.isTrashed,
  );

  return (
    <>
      <Head>
        <title>Starred - Google Drive</title>
        <meta name="description" content="This is a google drive clone!" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div>
        <FileHeader headerName={"Starred"} />
        <div className="h-[75vh] w-full overflow-y-auto p-5">
          {hasFiles || hasFolders ? (
            <>
              {hasFolders && (
                <div className="mb-5 flex flex-col space-y-4">
                  <h2>Folders</h2>
                  <div className="flex flex-wrap justify-start gap-x-3 gap-y-5 text-textC">
                    <GetFolders folderId="" select="starred" />
                  </div>
                </div>
              )}
              {hasFiles && (
                <div className="mb-5 flex flex-col space-y-4">
                  <h2>Files</h2>
                  <div className="flex flex-wrap justify-start gap-x-3 gap-y-5 text-textC">
                    <GetFiles folderId="" select="starred" />
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center">
              <Image
                draggable={false}
                src="/empty_state_starred.svg"
                width={500}
                height={500}
                alt="empty-state"
                className="w-48 object-cover object-center"
              />
              <h2 className="mb-4 text-2xl">No starred files</h2>
              <p className="text-sm text-gray-600">
                Add stars to things that you want to easily find later
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
