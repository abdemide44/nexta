const DEFAULT_THEME = {
  card: "border border-[#dfe5ec] bg-[#f6f8fc] hover:bg-[#eef2f8]",
  icon: "bg-[#e8eaed] text-[#5f6368]",
  pill: "bg-[#eef2f7] text-[#5f6368]",
  spotlight:
    "border border-[#dfe5ec] bg-white shadow-[0_16px_40px_-32px_rgba(95,99,104,0.45)]",
  glow: "from-white to-[#f7f9fc]",
};

const SUBJECT_THEMES = {
  THL: {
    card: "border border-[#aecbfa] bg-[#eef5ff] hover:bg-[#e2edff]",
    icon: "bg-[#1a73e8] text-white",
    pill: "bg-[#d3e3fd] text-[#0b57d0]",
    spotlight:
      "border border-[#aecbfa] bg-[#eef5ff] shadow-[0_20px_44px_-30px_rgba(26,115,232,0.8)]",
    glow: "from-[#eef5ff] to-white",
  },
  ARCHI2: {
    card: "border border-[#f6c891] bg-[#fff4e5] hover:bg-[#ffe9ce]",
    icon: "bg-[#f29900] text-white",
    pill: "bg-[#fde293] text-[#a14200]",
    spotlight:
      "border border-[#f6c891] bg-[#fff4e5] shadow-[0_20px_44px_-30px_rgba(242,153,0,0.7)]",
    glow: "from-[#fff4e5] to-white",
  },
  SE01: {
    card: "border border-[#81c995] bg-[#eefbf3] hover:bg-[#e0f6e8]",
    icon: "bg-[#188038] text-white",
    pill: "bg-[#ceead6] text-[#137333]",
    spotlight:
      "border border-[#81c995] bg-[#eefbf3] shadow-[0_20px_44px_-30px_rgba(24,128,56,0.72)]",
    glow: "from-[#eefbf3] to-white",
  },
} as const;

export const getSubjectTheme = (label: string) => {
  const key = (["THL", "ARCHI2", "SE01"] as const).find((code) =>
    label.toUpperCase().startsWith(code),
  );

  return key ? SUBJECT_THEMES[key] : DEFAULT_THEME;
};

export const getSubjectCode = (label: string) =>
  (["THL", "ARCHI2", "SE01"] as const).find((code) =>
    label.toUpperCase().startsWith(code),
  ) || null;

