import type { ReactNode } from "react";

export function BrowserFrame({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-[1.35rem] border border-[rgba(255,255,255,0.22)] bg-[linear-gradient(145deg,#E7ECF3_0%,#D2DBE7_100%)] p-2.5 shadow-[0_28px_70px_rgba(7,11,18,0.42),0_1px_0_rgba(255,255,255,0.75)_inset] sm:p-3.5">
      <div className="overflow-hidden rounded-xl border border-[#1E293B]/18 bg-[#18202E] shadow-[0_14px_34px_rgba(15,23,42,0.26)]">
        <div className="flex items-center gap-3 border-b border-[#CBD5E1]/80 bg-[#F4F6FA] px-3.5 py-2.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E06C75]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5C07B]/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#56B67A]/80" />
          </span>
          <span className="truncate rounded-md border border-[#CBD5E1]/70 bg-white px-3 py-1 text-[11px] font-medium text-[#334155]">
            {label}
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
