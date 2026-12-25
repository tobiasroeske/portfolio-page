"use client";

import { useContext, useState } from "react";
import {
  DemoFrame,
  fill,
  labelClass,
  secondaryClass,
} from "@/components/DemoFrame";
import { PanelOpenContext } from "@/components/panel-open";
import type { TranslatorTexts } from "@/content/schema";

const msPerWord = 75;
const toWords = (text: string) => text.split(" ");

/**
 * A translation that streams in, with sample texts and nothing sent. The
 * streaming is CSS only: the finished text is always in the document, so it
 * reserves its space, and opening the tab starts the animation by itself.
 */
export function TranslatorDemo({ texts }: { texts: TranslatorTexts }) {
  const open = useContext(PanelOpenContext);
  const [plays, setPlays] = useState(0);
  const [redos, setRedos] = useState(() => texts.paragraphs.map(() => 0));
  /** Redone paragraphs stream in at once instead of waiting for their turn. */
  const [alone, setAlone] = useState<number[]>([]);

  // The next opening shows the paragraphs one after the other again.
  if (!open && alone.length > 0) setAlone([]);

  // Independent of the versions shown: a changed delay would restart the text.
  const lengths = texts.paragraphs.map(({ versions }) =>
    Math.max(...versions.map((version) => toWords(version).length)),
  );
  const wordsBefore = (i: number) =>
    lengths.slice(0, i).reduce((sum, length) => sum + length, 0);

  const redo = (i: number) => {
    setRedos((all) => all.map((count, j) => (j === i ? count + 1 : count)));
    setAlone((all) => (all.includes(i) ? all : [...all, i]));
  };

  return (
    <DemoFrame
      title={texts.title}
      aside={
        <button
          type="button"
          onClick={() => {
            setPlays((count) => count + 1);
            setAlone([]);
          }}
          // Without motion there is nothing to play.
          className={`${secondaryClass} motion-reduce:hidden`}
        >
          {texts.replay}
        </button>
      }
    >
      <ul>
        {texts.paragraphs.map(({ source, versions }, i) => {
          const current = redos[i]! % versions.length;
          return (
            <li
              key={source}
              className="border-line flex flex-wrap items-start gap-x-6 gap-y-1.5 border-t py-4"
            >
              <p lang={texts.sourceLang} className="text-mute flex-[1_1_200px]">
                {source}
              </p>
              <div
                lang={texts.targetLang}
                className="relative grid flex-[1_1_200px] font-medium"
              >
                {/* Whole and in one piece for screen readers, announced when redone. */}
                <p aria-live="polite" className="sr-only select-none">
                  {versions[current]}
                </p>
                {/* All versions share one cell, so the longest reserves the space. */}
                {versions.map((version, v) => (
                  <p
                    key={v === current ? `${plays}-${redos[i]}` : version}
                    aria-hidden
                    className={`col-start-1 row-start-1 ${v === current ? "" : "invisible"}`}
                  >
                    {v === current ? (
                      <Streamed
                        text={version}
                        wordsBefore={alone.includes(i) ? 0 : wordsBefore(i)}
                      />
                    ) : (
                      version
                    )}
                  </p>
                ))}
              </div>
              <button
                type="button"
                aria-label={fill(texts.redoLabel, { number: i + 1 })}
                onClick={() => redo(i)}
                className={secondaryClass}
              >
                {texts.redo}
              </button>
            </li>
          );
        })}
      </ul>
      <div className={`${labelClass} mt-auto`}>
        <p>{texts.disclosure}</p>
        <p>{texts.hint}</p>
      </div>
    </DemoFrame>
  );
}

function Streamed({
  text,
  wordsBefore,
}: {
  text: string;
  wordsBefore: number;
}) {
  return toWords(text).map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span
        data-word
        className="stream"
        style={{ animationDelay: `${(wordsBefore + i) * msPerWord}ms` }}
      >
        {word}
      </span>
    </span>
  ));
}
