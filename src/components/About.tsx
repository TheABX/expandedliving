import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="border-t border-white/[0.06] bg-charcoal-50 py-24 md:py-32">
      <div className="section-container">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <p className="section-eyebrow">About</p>
          <h2 className="mt-3 text-3xl font-light tracking-tight text-white md:text-4xl">
            A better way to add living space
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/55 md:text-lg">
            Expanded Living specialises in premium expandable and transportable
            homes for Australian property owners. We focus on practical
            solutions — quality construction, efficient delivery, and homes
            designed to perform in real-world conditions.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
