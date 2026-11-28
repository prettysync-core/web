import { Container } from "@/components/primitives";

// TODO: replace the placeholder with the buildathon's real name before launch.
const facts = [
  "[BUILDATHON NAME] winner, 2026",
  "First pilot deployment live",
  "Runs on existing CCTV",
  "Works offline",
];

export function Credibility() {
  return (
    <section aria-label="Facts about Prettysync" className="border-y">
      <Container>
        <ul className="grid grid-cols-1 divide-y sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {facts.map((fact, index) => (
            <li
              key={fact}
              className={
                "py-6 text-sm text-muted-foreground sm:py-8 lg:px-6 lg:first:pl-0 " +
                (index >= 2 ? "sm:border-t lg:border-t-0" : "")
              }
            >
              {fact}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
