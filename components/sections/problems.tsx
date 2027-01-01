import { Eyebrow, Reveal, Section } from "@/components/primitives";
import { problems } from "@/lib/content";

export function Problems() {
  return (
    <Section aria-labelledby="problems-heading">
      <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-start lg:gap-16">
        <Reveal className="max-w-[40rem]">
          <Eyebrow>The problem</Eyebrow>
          <h2
            id="problems-heading"
            className="mt-5 text-3xl font-medium sm:text-4xl md:text-5xl"
          >
            Recording is not the same as knowing.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Every business we visit already has cameras. Almost none of them learn anything from
            the footage until after something has gone wrong.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          {/* Self hosted because it is small and sits in a fixed column. Larger
              photography should go through the Photo primitive and Cloudinary. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/control-room.webp"
            alt="A security control room: a wall of monitors showing dozens of camera feeds, with a single operator seated in front of them."
            width={900}
            height={675}
            loading="lazy"
            decoding="async"
            className="h-auto w-full border border-border object-cover"
          />
          <p className="mt-4 font-mono text-xs tracking-[0.1em] text-muted-foreground uppercase">
            The old answer: more screens, and one person to watch them
          </p>
        </Reveal>
      </div>

      <ul className="mt-14 border-t md:mt-20">
        {problems.map((problem, index) => (
          <Reveal
            as="li"
            key={problem.title}
            delay={index * 0.05}
            className="grid gap-2 border-b py-7 md:grid-cols-[6rem_1fr_1fr] md:items-baseline md:gap-8 md:py-9"
          >
            <p className="font-mono text-sm text-muted-foreground">0{index + 1}</p>
            <h3 className="text-xl font-medium md:text-2xl">{problem.title}</h3>
            <p className="text-muted-foreground">{problem.body}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
