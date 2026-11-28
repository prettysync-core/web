import { Eyebrow, Section } from "@/components/primitives";

type LegalPageProps = {
  title: string;
  updated: string;
  children: React.ReactNode;
};

/** Shared layout for the Privacy and Terms pages. */
export function LegalPage({ title, updated, children }: LegalPageProps) {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Section divider={false} className="pt-16 md:pt-24">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-6 text-4xl font-medium sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated {updated}</p>
        <div
          role="note"
          className="mt-10 max-w-[68ch] rounded-md border px-4 py-3 text-sm text-foreground"
        >
          Placeholder text. This page has not been reviewed by a lawyer and must be replaced before
          launch.
        </div>
        <div className="prose mt-12 max-w-[68ch] prose-site prose-headings:font-medium">
          {children}
        </div>
      </Section>
    </main>
  );
}
