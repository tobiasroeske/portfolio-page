import type { ReactNode } from "react";

export const buttonClass =
  "min-h-11 cursor-pointer rounded-[10px] px-4 text-[15px] hover:underline";
export const secondaryClass = `${buttonClass} bg-field`;
export const labelClass = "text-mute text-sm";

/** Fills the gaps of a text such as "Weiter mit {when}". */
export const fill = (
  template: string,
  values: Record<string, string | number>,
) =>
  template.replace(/\{(\w+)\}/g, (gap, key: string) =>
    String(values[key] ?? gap),
  );

/** The window every demo on the stage runs in. */
export function DemoFrame({
  title,
  aside,
  children,
}: {
  title: string;
  /** Next to the title, e.g. the progress. */
  aside: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="bg-frame flex min-w-0 flex-[1.7_1_480px] flex-col justify-center rounded-2xl p-[clamp(10px,1.6vw,20px)]">
      <div className="bg-panel flex min-h-[430px] flex-col gap-[18px] rounded-[20px] p-[clamp(18px,2.4vw,32px)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold">{title}</h3>
          {aside}
        </div>
        {children}
      </div>
    </div>
  );
}
