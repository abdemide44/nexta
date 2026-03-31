import Link from "next/link";
import { featuredModules } from "@/mock/mockDriveData";
import { getSubjectTheme } from "@/mock/subjectThemes";

function FeaturedModules() {
  return (
    <section className="mb-8 space-y-5">
      <div className="rounded-[28px] border border-[#d7e3ff] bg-gradient-to-r from-[#eef5ff] via-white to-[#eefbf3] p-6 shadow-[0_18px_44px_-34px_rgba(26,115,232,0.65)]">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0b57d0]">
              USTHB L2 Acad Informatique
            </p>
            <h2 className="text-3xl font-semibold text-[#202124]">
              Modules fondamentaux a suivre en priorite
            </h2>
            <p className="max-w-xl text-sm leading-6 text-[#5f6368]">
              Une interface Google Drive adaptee aux cours essentiels de L2 Acad:
              THL, ARCHI2 et SE01, avec acces rapide aux resumes, TD et fiches
              de revision.
            </p>
          </div>
          <div className="rounded-2xl border border-[#d2e3fc] bg-white px-4 py-3 text-sm text-[#5f6368] shadow-sm">
            <p className="font-semibold text-[#202124]">Semestre cible</p>
            <p>L2 Acad - Informatique USTHB</p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {featuredModules.map((module) => {
            const theme = getSubjectTheme(module.code);
            return (
              <Link
                key={module.code}
                href={`/drive/folders/${module.folderId}`}
                className={`group rounded-[24px] p-5 transition-transform duration-200 hover:-translate-y-1 ${theme.spotlight}`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.pill}`}
                  >
                    {module.code}
                  </span>
                  <span className="text-xs font-medium text-[#5f6368]">
                    {module.stats}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[#202124]">
                  {module.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#5f6368]">
                  {module.description}
                </p>
                <div className="mt-5 text-sm font-medium text-[#0b57d0]">
                  Ouvrir le module
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturedModules;
