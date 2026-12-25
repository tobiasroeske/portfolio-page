"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { BookingTexts } from "@/content/schema";

type Step = "slot" | "details" | "payment" | "done";

const stepNumber = { slot: 1, details: 2, payment: 3 };

/** Fills the gaps of a text such as "Weiter mit {when}". */
const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (gap, key: string) =>
    String(values[key] ?? gap),
  );

const buttonClass =
  "min-h-11 cursor-pointer rounded-[10px] px-4 text-[15px] hover:underline";
const primaryClass = `${buttonClass} bg-accent text-on-accent font-semibold`;
const secondaryClass = `${buttonClass} bg-field`;
const labelClass = "text-mute text-sm";

/** Booking a video analysis on ReSurf, with sample data and nothing sent. */
export function BookingDemo({ texts }: { texts: BookingTexts }) {
  const initial = {
    day: texts.slot.day.options[1]!,
    time: texts.slot.time.options[1]!,
    level: texts.details.level.options[1]!,
    goal: texts.details.goalValue,
    method: texts.payment.method.options[0]!,
  };
  const [booking, setBooking] = useState(initial);
  const [step, setStep] = useState<Step>("slot");
  const [moved, setMoved] = useState(false);
  const stepRef = useRef<HTMLDivElement>(null);
  const id = useId();

  // The pressed button is gone, so the focus moves on to the new step.
  useEffect(() => {
    if (moved) stepRef.current?.focus();
  }, [step, moved]);

  const set = (key: keyof typeof initial) => (value: string) =>
    setBooking((b) => ({ ...b, [key]: value }));
  const goTo = (next: Step) => {
    setStep(next);
    setMoved(true);
  };

  const when = fill(texts.when, { day: booking.day, time: booking.time });
  const progress =
    step === "done"
      ? texts.finished
      : fill(texts.progress, { step: stepNumber[step] });

  return (
    <div className="bg-frame flex min-w-0 flex-[1.7_1_480px] flex-col justify-center rounded-2xl p-[clamp(10px,1.6vw,20px)]">
      <div className="bg-panel flex min-h-[430px] flex-col gap-[18px] rounded-[20px] p-[clamp(18px,2.4vw,32px)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold">{texts.title}</h3>
          <p className={labelClass}>{progress}</p>
        </div>
        <div
          key={step}
          ref={stepRef}
          role="group"
          aria-label={progress}
          aria-describedby={step === "done" ? `${id}-done` : undefined}
          tabIndex={-1}
          className={`flex flex-1 flex-col ${moved ? "appear" : ""}`}
        >
          {step === "slot" && (
            <StepForm
              next={fill(texts.slot.next, { when })}
              onNext={() => goTo("details")}
            >
              <Choice
                {...texts.slot.day}
                value={booking.day}
                onChange={set("day")}
              />
              <Choice
                {...texts.slot.time}
                value={booking.time}
                onChange={set("time")}
              />
            </StepForm>
          )}
          {step === "details" && (
            <StepForm
              back={{ label: texts.back, onClick: () => goTo("slot") }}
              next={texts.details.next}
              onNext={() => goTo("payment")}
            >
              <Choice
                {...texts.details.level}
                value={booking.level}
                onChange={set("level")}
              />
              <div className="flex flex-col gap-[18px]">
                <label htmlFor={`${id}-goal`} className={labelClass}>
                  {texts.details.goal}
                </label>
                <input
                  id={`${id}-goal`}
                  value={booking.goal}
                  onChange={(e) => set("goal")(e.target.value)}
                  autoComplete="off"
                  className="border-line bg-panel min-h-11 w-full rounded-[10px] border px-3.5 text-base"
                />
              </div>
            </StepForm>
          )}
          {step === "payment" && (
            <StepForm
              back={{ label: texts.back, onClick: () => goTo("details") }}
              next={texts.payment.next}
              onNext={() => goTo("done")}
            >
              <div className="border-line flex justify-between gap-4 border-b pb-4">
                <p>
                  {texts.payment.item}
                  <span className="text-mute block">{when}</span>
                </p>
                <p className="text-2xl font-bold whitespace-nowrap">
                  {texts.payment.price}
                </p>
              </div>
              <Choice
                {...texts.payment.method}
                value={booking.method}
                onChange={set("method")}
              />
            </StepForm>
          )}
          {step === "done" && (
            <div className="flex flex-1 flex-col gap-[18px]">
              <p
                id={`${id}-done`}
                className="text-[32px] leading-[1.1] font-bold"
              >
                {fill(texts.done.title, { when })}
              </p>
              <p>{texts.done.body}</p>
              <div className="mt-auto">
                <button
                  type="button"
                  onClick={() => {
                    setBooking(initial);
                    goTo("slot");
                  }}
                  className={secondaryClass}
                >
                  {texts.done.restart}
                </button>
              </div>
            </div>
          )}
        </div>
        <p className={labelClass}>{texts.hint}</p>
      </div>
    </div>
  );
}

function StepForm({
  children,
  back,
  next,
  onNext,
}: {
  children: ReactNode;
  back?: { label: string; onClick: () => void };
  next: string;
  onNext: () => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onNext();
      }}
      className="flex flex-1 flex-col gap-[18px]"
    >
      {children}
      <div className="mt-auto flex flex-wrap gap-2">
        {back && (
          <button
            type="button"
            onClick={back.onClick}
            className={secondaryClass}
          >
            {back.label}
          </button>
        )}
        <button type="submit" className={primaryClass}>
          {next}
        </button>
      </div>
    </form>
  );
}

/** Radio buttons that look like buttons. */
function Choice({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className={`${labelClass} mb-[18px]`}>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="bg-field has-checked:bg-accent has-checked:text-on-accent has-focus-visible:outline-accent relative inline-flex min-h-11 cursor-pointer items-center rounded-[10px] px-4 text-[15px] hover:underline has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
          >
            {/* Invisible, as the label shows state and focus; with forced colors it cannot, so the native control returns. */}
            <input
              type="radio"
              name={name}
              value={option}
              checked={option === value}
              onChange={() => onChange(option)}
              className="absolute inset-0 cursor-pointer appearance-none outline-none forced-colors:static forced-colors:mr-2 forced-colors:appearance-auto"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
