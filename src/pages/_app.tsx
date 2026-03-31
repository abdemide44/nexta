import { type AppType } from "next/app";
import "@/styles/globals.css";
import Header from "@/components/headerComponents/Header";
import SideMenu from "@/components/SideMenu";

const MyApp: AppType = ({ Component, pageProps }) => {
  return (
    <main className="flex min-h-screen flex-col overflow-hidden bg-[#f8fafd]">
      <Header />
      <section className="mb-5 flex h-full w-screen flex-1 gap-4 px-3 pb-3 tablet:px-5 tablet:pr-6">
        <div>
          <SideMenu />
        </div>
        <div className="flex flex-1">
          <div className="h-[calc(100vh-88px)] w-full overflow-hidden rounded-[28px] border border-[#dde3ea] bg-white shadow-sm">
            <Component {...pageProps} />
          </div>
        </div>
      </section>
    </main>
  );
};

export default MyApp;
