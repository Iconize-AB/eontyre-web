import {Parallax} from '@/components/motion/Parallax'
import {RollingLabel} from '@/components/motion/RollingLabel'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import {SiteIntro} from '@/components/SiteChrome'
import {SmartLink} from '@/components/SmartLink'
import type {BlockOf} from '@/sanity/content-types'

type Block = BlockOf<'heroSceneBlock'>

/**
 * The home hero: centered title, then a laptop rising out of a dark landscape.
 * The scene scales with the viewport width (1440px is the design size).
 */
export function HeroSceneBlock({block}: {block: Block}) {
  const {overline, heading, subtitle, button, laptopImage, landscapeImage} = block

  return (
    <>
      {/* Outside the section, so it covers the header too. */}
      <SiteIntro />
      <Section settings={block} padded={false} className="relative isolate overflow-clip">
        {/* Grey sky that darkens into the page colour at the bottom. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{background: 'linear-gradient(var(--fg-subtle) 0%, var(--fg-subtle) 70%, var(--bg) 100%)'}}
        />

        <div className="container-site relative z-[2] pt-[clamp(104px,9vw,131px)] text-center">
          <div className="hero-copy mx-auto flex max-w-[1000px] flex-col items-center">
            {overline ? <p className="type-eyebrow !text-fg">{overline}</p> : null}
            <h1 className="type-display mt-[10px] text-fg">{heading}</h1>
            {subtitle ? <p className="mt-[14px] max-w-[560px] text-[16px] leading-[1.6] text-fg">{subtitle}</p> : null}
            {button?.label ? (
              <SmartLink
                link={button.link}
                data-cursor="cta"
                className="rolling mt-[27px] inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full bg-bg px-8 text-[14px] font-medium text-fg"
              >
                <RollingLabel>{button.label}</RollingLabel>
              </SmartLink>
            ) : null}
          </div>
        </div>

        <div className="relative mt-5 h-[max(380px,56.8vw)]">
          {/* Laptop: wider than the page, so the screen is about 1050px at 1440px. */}
          <div className="hero-laptop absolute left-1/2 top-0 z-[1] aspect-[1670/1064] w-[max(116%,600px)] -translate-x-1/2">
            <SanityImage image={laptopImage} sizes="(min-width: 1440px) 1670px, 116vw" preload />
          </div>
          {/* Landscape in front of the laptop's base. Decorative. */}
          <Parallax aria-hidden="true" className="absolute inset-x-0 bottom-0 z-[3] h-[max(130px,33.34vw)]">
            <SanityImage
              image={landscapeImage ? {...landscapeImage, alt: ''} : landscapeImage}
              sizes="100vw"
            />
          </Parallax>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 z-[4] h-[max(60px,11.12vw)]"
            style={{background: 'linear-gradient(rgba(8,8,8,0) 0%, var(--bg) 95%)'}}
          />
        </div>
      </Section>
    </>
  )
}
