/**
 * Team/Founders page.
 *
 * Presents the founder. The portrait sits beside the biography on desktop,
 * separated by a hairline rule, and stacks above it on narrow screens.
 * Hovering, focusing or tapping the portrait opens a circular mask revealing a
 * marked-up version of the photo and draws on the signature.
 *
 * Built as a standard scrolling page using `PageShell`.
 *
 * @module Team
 */
import { useEffect } from 'react';
import PageShell from '../components/PageShell';
import Kicker from '../components/Kicker';
import SectionHeading from '../components/SectionHeading';
import FoundersPhoto from '../components/FoundersPhoto';
import CornerOrnament from '../components/CornerOrnament';
import { Reveal } from '../lib/reveal';
import { FOUNDER_LINKS } from '../config';

interface Member {
  name: string;
  role: string;
  long: string;
  github: string;
  linkedin: string;
}

const FOUNDER: Member = {
  name: 'HARISH SENTHILKUMAR',
  role: 'FOUNDER · INTELLIGENCE & ARCHITECTURE',
  long: "I dropped out of NIT Trichy, an Ivy League equivalent, to build Untether. A product I'm building because I want to focus on what matters rather than on remembering every conversation, every detail and every commitment. It runs locally because I would never wear an always-on camera that sends my life to someone else’s server. And it knows me, because I wanted something that actually just works instead of needing a 30-line prompt.",
  github: FOUNDER_LINKS.harish.github,
  linkedin: FOUNDER_LINKS.harish.linkedin,
};

function Role({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="u-annotation mt-2"
      style={{
        letterSpacing: '0.28em',
        color: 'var(--accent-red)',
        fontSize: '0.875rem',
        fontWeight: 700,
      }}
    >
      {children}
    </p>
  );
}

function Social({ m }: { m: Member }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        aria-disabled="true"
        className="u-annotation u-hit transition-colors duration-ui ease-mech hover:text-accent"
        data-cursor="link"
      >
        GITHUB ↗
      </a>
      <a
        href={m.linkedin}
        target="_blank"
        rel="noreferrer"
        className="u-annotation u-hit transition-colors duration-ui ease-mech hover:text-accent"
        data-cursor="link"
      >
        LINKEDIN ↗
      </a>
    </div>
  );
}

export default function Team() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <PageShell>
      <div className="relative mx-auto w-full max-w-5xl px-6 py-20 md:px-10">
        <CornerOrnament kind="c6" />
        <Reveal index={0}>
          <Kicker>TEAM</Kicker>
        </Reveal>
        <Reveal index={1} className="mt-5">
          <SectionHeading as="h1">One person, one obsession.</SectionHeading>
        </Reveal>
        <Reveal index={2} as="p" className="u-body u-body-teal mt-6">
          Untether is built on the belief that the most personal technology ever made should also be
          the most private.
        </Reveal>

        {/*
          Portrait beside the bio on desktop, stacked below `lg`. The middle
          column is the divider itself, so it stretches to the taller of the two
          without anyone having to know which that is; on mobile the same
          element becomes the horizontal rule between the stacked blocks.

          The 13rem image column, the 2.5rem name and the 0.875rem role are a
          matched set: together they land the bottom of the photo on the links
          row (within 1px from 1024px to 3440px, since all four scale off the
          fluid root). That balance assumes the bio wraps to seven lines — edit
          the copy enough to change the line count and the sizes need retuning.
          The breakpoint is `lg` rather than 900px because at 900-1023px the bio
          takes an eighth line and the alignment drifts ~32px.
        */}
        <Reveal
          index={3}
          className="mt-14 grid gap-8 lg:grid-cols-[13rem_1px_minmax(0,1fr)] lg:gap-x-12"
        >
          <FoundersPhoto className="mx-auto w-full max-w-[18rem] lg:mx-0 lg:max-w-[13rem]" />

          <div
            aria-hidden="true"
            className="h-px w-full lg:h-auto lg:w-px"
            style={{ background: 'var(--hairline)' }}
          />

          <div>
            {/* Sized against the portrait, not the shared u-tile-title scale:
                the name, role and image are tuned together so the bottom of the
                photo lands on the links row. See the comment on the grid above. */}
            <h2 className="u-display u-tile-title" style={{ fontSize: '2.5rem' }}>
              {FOUNDER.name}
            </h2>
            <Role>{FOUNDER.role}</Role>
            <p className="u-body u-body-teal mt-5" style={{ maxWidth: 'none' }}>
              {FOUNDER.long}
            </p>
            <Social m={FOUNDER} />
          </div>
        </Reveal>
      </div>
    </PageShell>
  );
}
