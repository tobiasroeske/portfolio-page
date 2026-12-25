"use client";

import { useState, type ReactNode } from "react";
import {
  buttonClass,
  DemoFrame,
  fill,
  labelClass,
} from "@/components/DemoFrame";
import type { InquiryTexts } from "@/content/schema";

type View = "read" | "calculate" | "draft";

/**
 * One guest request seen three ways: the model reads it, plain code does the
 * sums, the model words the reply. Below, the planned surf briefing. All sample
 * data, nothing sent.
 */
export function InquiryDemo({ texts }: { texts: InquiryTexts }) {
  const { read, calculate, draft, briefing } = texts;
  const [open, setOpen] = useState<View>("read");
  const [switched, setSwitched] = useState(false);

  const views: { id: View; name: string; content: ReactNode }[] = [
    {
      id: "read",
      name: read.name,
      content: (
        <Facts facts={[read.period, read.guests, read.room, read.level]} />
      ),
    },
    {
      id: "calculate",
      name: calculate.name,
      content: (
        <Facts
          facts={[
            calculate.beds,
            calculate.week,
            calculate.total,
            calculate.modelDecides,
          ]}
        />
      ),
    },
    {
      id: "draft",
      name: draft.name,
      content: (
        <>
          <p>
            {fill(draft.reply, {
              period: read.period.value,
              total: calculate.total.value,
            })}
          </p>
          <p className={`${labelClass} mt-3`}>{draft.approval}</p>
        </>
      ),
    },
  ];

  return (
    <>
      <DemoFrame
        title={texts.title}
        aside={<p className={labelClass}>{texts.badge}</p>}
      >
        <p className="bg-field rounded-xl p-4">{texts.message}</p>
        <div
          role="group"
          aria-label={texts.viewsLabel}
          className="flex flex-wrap gap-2"
        >
          {views.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === open}
              onClick={() => {
                setOpen(id);
                setSwitched(true);
              }}
              className={`${buttonClass} bg-field aria-pressed:bg-accent aria-pressed:text-on-accent forced-colors:aria-pressed:border-2`}
            >
              {name}
            </button>
          ))}
        </div>
        {/* All views share one cell, so the tallest reserves the space. */}
        <div className="grid">
          {views.map(({ id, content }) => (
            <div
              key={id}
              className={`col-start-1 row-start-1 ${id !== open ? "invisible" : switched ? "appear" : ""}`}
            >
              {content}
            </div>
          ))}
        </div>
      </DemoFrame>

      {/* A full line of its own below the project text and the demo. */}
      <div className="bg-frame min-w-0 basis-full rounded-2xl p-[clamp(10px,1.6vw,20px)]">
        <div className="bg-panel flex flex-col gap-3.5 rounded-[20px] p-[clamp(18px,2.4vw,32px)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-bold">{briefing.title}</h3>
            <p className={labelClass}>{briefing.badge}</p>
          </div>
          <dl className="flex flex-wrap gap-7">
            {briefing.conditions.map(({ label, value }) => (
              // The value is read after its label but shown above it.
              <div key={label} className="flex flex-col-reverse">
                <dt className={labelClass}>{label}</dt>
                <dd className="text-[28px] leading-[1.1] font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          <p>{briefing.suggestion}</p>
        </div>
      </div>
    </>
  );
}

function Facts({ facts }: { facts: { label: string; value: string }[] }) {
  return (
    <dl>
      {facts.map(({ label, value }) => (
        <div
          key={label}
          className="border-line flex justify-between gap-4 border-t py-2.5"
        >
          <dt className="text-mute">{label}</dt>
          <dd className="text-right font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
