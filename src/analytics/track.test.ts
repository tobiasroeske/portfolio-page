import { afterEach, describe, expect, it, vi } from "vitest";

/** The website id is fixed at build time, so every case loads the module anew. */
async function load(websiteId: string) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_UMAMI_WEBSITE_ID", websiteId);
  vi.stubGlobal("window", {});
  return import("./track");
}

const startUmami = () => {
  const track = vi.fn();
  window.umami = { track };
  return track;
};

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("track", () => {
  it("sends events to Umami", async () => {
    const { track } = await load("some-id");
    const sent = startUmami();
    track("case-study-open", { slug: "ai-translator" });
    expect(sent.mock.calls).toEqual([
      ["case-study-open", { slug: "ai-translator" }],
    ]);
  });

  it("keeps events until the script has loaded and sends them once", async () => {
    const { track, flush } = await load("some-id");
    track("application-link", { via: "apptiva" });
    track("cv-download", { file: "/cv/a.pdf" });
    const sent = startUmami();
    flush();
    flush();
    expect(sent.mock.calls).toEqual([
      ["application-link", { via: "apptiva" }],
      ["cv-download", { file: "/cv/a.pdf" }],
    ]);
  });

  it("does nothing without a website id", async () => {
    const { track, flush } = await load("");
    const sent = startUmami();
    track("palette-use", { target: "about" });
    flush();
    expect(sent).not.toHaveBeenCalled();
  });
});

describe("readVia", () => {
  it("reads the company from an application link", async () => {
    const { readVia } = await load("");
    expect(readVia("?via=apptiva")).toBe("apptiva");
    expect(readVia("?a=1&via=%20apptiva%20")).toBe("apptiva");
  });

  it("finds nothing without a value", async () => {
    const { readVia } = await load("");
    for (const query of ["", "?a=1", "?via=", "?via=%20"]) {
      expect(readVia(query), query).toBeUndefined();
    }
  });
});
