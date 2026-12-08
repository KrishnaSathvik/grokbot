"use client";

import { exportedAvatarAsset, EXPORTED_APPEARANCES } from "@/data/avatar-assets";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatedAvatar } from "@/components/avatar/AnimatedAvatar";
import { Avatar } from "@/components/avatar/Avatar";
import {
  ALL_SHAPES,
  COLORS,
  EXPRESSIONS,
  EXTENDED_SHAPES,
  SHAPES,
  type AvatarAppearance,
  type AvatarColor,
  type AvatarExpression,
  type AvatarShape,
  type AvatarState,
} from "@/lib/avatar";

const DEFAULT: AvatarAppearance = { shape: "pebble", color: "blue", expression: "happy" };
const PREVIEW_STATES: { id: AvatarState; label: string }[] = [
  { id: "idle", label: "Idle" },
  { id: "thinking", label: "Thinking" },
  { id: "notification", label: "Needs you" },
];

const pick = <T,>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)];

/** Reads ?shape=&color=&expression= from a shared link; ignores anything not in the catalogues. */
function appearanceFromUrl(search: string): AvatarAppearance | null {
  const q = new URLSearchParams(search);
  const shape = ALL_SHAPES.find((s) => s.id === q.get("shape"))?.id;
  const color = COLORS.find((c) => c.id === q.get("color"))?.id;
  const expression = EXPRESSIONS.find((e) => e.id === q.get("expression"))?.id;
  if (!shape && !color && !expression) return null;
  return {
    shape: (shape ?? DEFAULT.shape) as AvatarShape,
    color: (color ?? DEFAULT.color) as AvatarColor,
    expression: (expression ?? DEFAULT.expression) as AvatarExpression,
  };
}

function download(href: string, filename: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function Tile({
  selected,
  label,
  onClick,
  children,
  caption,
}: {
  selected: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
  caption?: string;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={label}
      onClick={onClick}
      className="tile flex min-h-11 w-[88px] flex-none snap-start flex-col items-center gap-1.5 p-2.5 sm:w-auto"
    >
      {children}
      <span className={`font-display text-[12.5px] leading-none ${selected ? "font-semibold text-ink" : "text-muted"}`}>{label}</span>
      {caption ? <span className="font-display text-[10px] uppercase tracking-[0.06em] text-subtle">{caption}</span> : null}
    </button>
  );
}

function Group({ id, title, count, children }: { id: string; title: string; count: number; children: ReactNode }) {
  return (
    <div id={id} data-anchor className="scroll-mt-[248px] border-t border-rule pt-5 first:border-t-0 first:pt-0 lg:scroll-mt-32">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[17px] font-extrabold tracking-tight">{title}</h3>
        <span className="eyebrow text-muted">{count}</span>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

/**
 * Live character on the left, controls on the right: see it, change it, watch
 * it change. The three catalogues double as the controls.
 */
export function AvatarStudio() {
  const [look, setLook] = useState<AvatarAppearance>(DEFAULT);
  const [state, setState] = useState<AvatarState>("idle");
  const [status, setStatus] = useState("");
  const svgHost = useRef<HTMLDivElement>(null);
  const set = <K extends keyof AvatarAppearance>(key: K, value: AvatarAppearance[K]) =>
    setLook((l) => ({ ...l, [key]: value }));

  // Apply a shared look once, after hydration, so server and client render the same first frame.
  useEffect(() => {
    const shared = appearanceFromUrl(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
    if (shared) setLook(shared);
  }, []);

  const shapeName = ALL_SHAPES.find((s) => s.id === look.shape)!.name;
  const extended = EXTENDED_SHAPES.some((s) => s.id === look.shape);
  const exported = exportedAvatarAsset(look, state);
  const fileBase = `grok-bot-avatar-${look.shape}-${look.color}-${look.expression}`;

  const svgText = () => {
    const svg = svgHost.current?.querySelector("svg");
    return svg ? `<?xml version="1.0" encoding="UTF-8"?>\n${svg.outerHTML}` : null;
  };
  const exportSvg = () => {
    const text = svgText();
    if (!text) return;
    const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
    download(url, `${fileBase}.svg`);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("SVG downloaded.");
  };
  const exportPng = async () => {
    if (exported) {
      download(exported, `${fileBase}.png`);
      setStatus("PNG downloaded.");
      return;
    }
    const text = svgText();
    if (!text) return;
    const img = new Image();
    const url = URL.createObjectURL(new Blob([text], { type: "image/svg+xml" }));
    try {
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("render failed"));
        img.src = url;
      });
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1024;
      canvas.getContext("2d")!.drawImage(img, 0, 0, 1024, 1024);
      download(canvas.toDataURL("image/png"), `${fileBase}.png`);
      setStatus("PNG downloaded.");
    } catch {
      setStatus("Couldn’t make a PNG in this browser. Try the SVG.");
    } finally {
      URL.revokeObjectURL(url);
    }
  };
  const copyLink = async () => {
    const url = new URL(window.location.href);
    url.search = new URLSearchParams({ shape: look.shape, color: look.color, expression: look.expression }).toString();
    url.hash = "studio";
    try {
      await navigator.clipboard.writeText(url.toString());
      setStatus("Link copied.");
    } catch {
      window.history.replaceState(null, "", url.toString());
      setStatus("Link is in the address bar.");
    }
  };
  const colourName = COLORS.find((c) => c.id === look.color)!.name;
  const expressionName = EXPRESSIONS.find((e) => e.id === look.expression)!.name;

  const row = "no-scrollbar -mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:overflow-visible sm:px-0";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(320px,6fr)] lg:gap-14">
      {/* Live avatar: a compact sticky strip on mobile, the hero of the section on desktop.
          A direct grid child so it can stick for the full height of the controls. */}
      <div className="sticky top-[125px] z-20 -mx-5 flex items-center gap-5 self-start border-b border-rule bg-paper px-5 py-3 lg:mx-0 lg:flex-col lg:items-center lg:border lg:border-rule lg:bg-wash lg:px-8 lg:pb-8 lg:pt-10">
          <AnimatedAvatar
            appearance={look}
            state={state}
            className="h-[88px] w-[88px] flex-none lg:h-[min(30vw,380px)] lg:w-[min(30vw,380px)]"
            title={`${shapeName} ${colourName} avatar, ${expressionName}`}
          />
          <div className="min-w-0 flex-1 font-display lg:mt-6 lg:w-full lg:text-center">
            <p className="eyebrow text-muted">Your avatar</p>
            <p className="mt-1 text-[16px] font-semibold leading-snug" aria-live="polite">
              {shapeName} · {expressionName} · {colourName}
            </p>
            <p className="mt-2 text-[13px] text-muted" aria-live="polite">
              {exported
                ? "Exported artwork · still preview"
                : extended
                  ? "Marketplace shape name, redrawn here · not official artwork"
                  : "Approximate preview · no export for this combination"}
            </p>
            <div className="mt-3 hidden flex-wrap gap-2 lg:flex lg:justify-center" role="group" aria-label="Preview animation">
              {PREVIEW_STATES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={state === s.id}
                  onClick={() => setState(s.id)}
                  className="pill min-h-9 px-3.5 text-[13px]"
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-4 lg:justify-center">
            <button type="button" className="min-h-11 text-[14px] font-semibold underline underline-offset-4" onClick={() => {
              setLook(
                Math.random() < 0.5
                  ? pick(EXPORTED_APPEARANCES)
                  : { shape: pick(ALL_SHAPES).id as AvatarShape, color: pick(COLORS).id as AvatarColor, expression: pick(EXPRESSIONS).id as AvatarExpression },
              );
              setState("idle");
            }}>Randomize</button>
            <button
              type="button"
              className="min-h-11 underline mt-2 text-[13px] font-semibold text-muted underline-offset-4 hover:text-ink hover:underline lg:mt-4"
              onClick={() => {
                setLook(DEFAULT);
                setState("idle");
              }}
            >
              Reset
            </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 lg:justify-center" role="group" aria-label="Save or share">
              <button type="button" className="pill min-h-9 px-3.5 text-[13px]" onClick={exportPng}>PNG</button>
              <button type="button" className="pill min-h-9 px-3.5 text-[13px]" onClick={exportSvg}>SVG</button>
              <button type="button" className="pill min-h-9 px-3.5 text-[13px]" onClick={copyLink}>Copy link</button>
            </div>
            <p className="mt-2 min-h-5 text-[13px] text-muted" role="status">{status}</p>
            <div ref={svgHost} hidden>
              <Avatar appearance={look} state="idle" time={0} size={512} procedural />
            </div>
          </div>
      </div>

      <div className="flex min-w-0 flex-col gap-7">
        <p className="eyebrow text-muted">Customise</p>
        <Group id="shapes" title="Shape" count={SHAPES.length}>
          <div role="radiogroup" aria-label="Shape" className={`${row} sm:grid-cols-4`}>
            {SHAPES.map((s) => (
              <Tile key={s.id} label={s.name} selected={look.shape === s.id} onClick={() => set("shape", s.id as AvatarShape)}>
                <Avatar appearance={{ shape: s.id, color: "blue", expression: "neutral" }} time={0} size={48} tight />
              </Tile>
            ))}
          </div>
        </Group>

        <Group id="more-shapes" title="Marketplace shapes" count={EXTENDED_SHAPES.length}>
          <p className="-mt-1 mb-3 font-display text-[13.5px] text-muted">
            Shape names used by Bots on the official Marketplace, redrawn by this guide. Approximations, not official artwork.
          </p>
          <div role="radiogroup" aria-label="Marketplace shape" className={`${row} sm:grid-cols-4`}>
            {EXTENDED_SHAPES.map((s) => (
              <Tile key={s.id} label={s.name} selected={look.shape === s.id} onClick={() => set("shape", s.id as AvatarShape)}>
                <Avatar appearance={{ shape: s.id, color: "blue", expression: "neutral" }} time={0} size={48} tight />
              </Tile>
            ))}
          </div>
        </Group>

        <Group id="expressions" title="Expression" count={EXPRESSIONS.length}>
          <div role="radiogroup" aria-label="Expression" className={`${row} sm:grid-cols-4 md:grid-cols-8 lg:grid-cols-4 xl:grid-cols-8`}>
            {EXPRESSIONS.map((e) => (
              <Tile
                key={e.id}
                label={e.name}
                selected={look.expression === e.id}
                onClick={() => set("expression", e.id as AvatarExpression)}
              >
                <Avatar appearance={{ shape: "circle", color: "blue", expression: e.id }} time={0} size={48} tight />
              </Tile>
            ))}
          </div>
        </Group>

        <Group id="colours" title="Colour" count={COLORS.length}>
          <div role="radiogroup" aria-label="Colour" className={`${row} sm:grid-cols-6`}>
            {COLORS.map((c) => (
              <Tile
                key={c.id}
                label={c.name}
                caption={c.hex}
                selected={look.color === c.id}
                onClick={() => set("color", c.id as AvatarColor)}
              >
                <span className="block h-9 w-9 rounded-full border border-rule" style={{ background: c.hex }} aria-hidden="true" />
              </Tile>
            ))}
          </div>
        </Group>
        <p className="font-display text-[14px] text-muted">
          Try a different shape, expression or colour. Your selections appear in the live preview.
        </p>
      </div>
    </div>
  );
}
