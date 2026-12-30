import { Button } from "@/components/Button";
import { Globe } from "@/components/motion/Globe";
import { Section } from "@/components/Section";
import type { BlockOf } from "@/sanity/content-types";

type Block = BlockOf<"globeHeroBlock">;

/** Page top: the turning globe of dots behind the title. It can turn into a tyre as the page scrolls. */
export function GlobeHeroBlock({ block }: { block: Block }) {
  const buttons = block.buttons?.filter((button) => button.label) ?? [];
  const morph = Boolean(block.morph);

  return (
    // With the tyre, the section is taller than the screen and its content stays pinned while it scrolls by.
    <Section
      settings={block}
      padded={false}
      className={morph ? "h-[200svh] motion-reduce:h-auto" : ""}
    >
      <div
        data-morph-track={morph || undefined}
        className={morph ? "h-full motion-reduce:h-auto" : ""}
      >
        <div
          className={`relative overflow-hidden ${morph ? "sticky top-0 h-svh min-h-[640px] motion-reduce:static motion-reduce:h-auto" : ""}`}
        >
          <Globe
            morph={morph}
            className="absolute top-[calc(50%+40px)] left-1/2 aspect-[900/775] h-[min(86%,880px)] max-w-none -translate-x-1/2 -translate-y-1/2"
          />
          {/* The text lets the mouse through to the globe; the buttons don't. */}
          <div className="hero-copy container-site pointer-events-none relative flex min-h-[max(640px,100svh)] flex-col items-center justify-center gap-5 pt-24 pb-16 text-center">
            {block.eyebrow && (
              <p className="type-eyebrow text-fg-on-image-strong!">
                {block.eyebrow}
              </p>
            )}
            <h1 className="type-display max-w-[760px]">{block.heading}</h1>
            {block.body && (
              <p className="type-body max-w-[520px] text-fg!">{block.body}</p>
            )}
            {buttons.length > 0 && (
              <div className="pointer-events-auto mt-3 flex flex-wrap justify-center gap-3">
                {buttons.map((button, index) => (
                  <Button
                    key={button._key}
                    button={
                      index === 1 ? { ...button, variant: "outline" } : button
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
