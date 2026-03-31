import Head from "next/head";
import GetFiles from "@/components/GetFiles";
import GetFolders from "@/components/GetFolders";
import FileHeader from "@/components/FileHeader";
import FeaturedModules from "@/components/FeaturedModules";
import Image from "next/image";
import { fetchFiles } from "@/hooks/fetchFiles";

export default function Home() {
  const list = fetchFiles("", "");
  const hasFolders = list.some((item) => item.isFolder && !item.isTrashed);
  const hasFiles = list.some((item) => !item.isFolder && !item.isTrashed);

  return (
    <>
      <Head>
        <title>USTHB L2 Acad - Cours Informatique</title>
        <meta
          name="description"
          content="Bibliotheque frontend-only des cours fondamentaux USTHB L2 Acad: THL, ARCHI2 et SE01."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div>
        <FileHeader headerName={"USTHB L2 Acad - Cours Informatique"} />
        <div className="h-[75vh] w-full overflow-y-auto p-5">
          <FeaturedModules />
          {hasFiles || hasFolders ? (
            <>
              {hasFolders && (
                <div className="mb-5 flex flex-col space-y-4">
                  <h2>Modules et dossiers principaux</h2>
                  <div className="flex flex-wrap justify-start gap-x-3 gap-y-5 text-textC">
                    <GetFolders folderId="" select="" />
                  </div>
                </div>
              )}
              {hasFiles && (
                <div className="mb-5 flex flex-col space-y-4">
                  <h2>Supports recents a consulter</h2>
                  <div className="flex flex-wrap justify-start gap-x-3 gap-y-5 text-textC">
                    <GetFiles folderId="" select="" />
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex h-full flex-col items-center justify-center">
              <h2 className="mb-5 text-xl font-medium text-textC">
                Espace local des cours fondamentaux de L2 Acad
              </h2>
              <Image
                draggable={false}
                src="/empty_state_drive.png"
                width={500}
                height={500}
                alt="empty-state"
                className="w-full max-w-2xl object-cover object-center"
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
