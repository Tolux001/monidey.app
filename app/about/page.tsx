import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { aboutContent } from "@/lib/content/about";
import { Eye, Compass, Layers, Lock, Info } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "About — MoniDey",
  description:
    "MoniDey is a personal finance companion built to help people understand, organize and manage their everyday finances. Read the story and the product principles behind it.",
  path: "/about",
});

const beliefIcons = [Eye, Compass, Layers, Lock];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About MoniDey"
        title="We believe managing money should feel clearer."
        lede={aboutContent.intro}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/about", label: "About" },
        ]}
      />

      <section className="section" aria-labelledby="story-title">
        <div className="container story">
          <div>
            <Reveal className="section-head">
              <p className="eyebrow">Our story</p>
              <h2 id="story-title" className="display-2">
                Built around one missing view.
              </h2>
            </Reveal>
            <Reveal className="story__body">
              {aboutContent.story.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </Reveal>
          </div>

          <Reveal className="story__aside" delay={0.08}>
            <h3>MoniDey at a glance</h3>
            <dl>
              {aboutContent.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd className={fact.value === "TO BE SUPPLIED" ? "ph" : undefined}>
                    {fact.value === "TO BE SUPPLIED" ? "To be supplied" : fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="beliefs-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">What we believe</p>
            <h2 id="beliefs-title" className="display-2">
              A calmer way to look at money.
            </h2>
            <p className="lede">
              These beliefs shape the product more than any feature list. They are also the
              reasons we say no to some ideas.
            </p>
          </Reveal>

          <div className="about-values">
            {aboutContent.beliefs.map((belief, index) => {
              const Icon = beliefIcons[index] ?? Eye;
              return (
                <Reveal as="article" className="about-value" key={belief.title} delay={index * 0.05}>
                  <span className="about-value__icon">
                    <Icon />
                  </span>
                  <h3>{belief.title}</h3>
                  <p>{belief.text}</p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="statement" delay={0.1}>
            <p style={{ marginTop: "2.5rem" }}>
              MoniDey is not here to tell you what to do with your money.{" "}
              <strong>It is here to help you see it clearly.</strong>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="audience-title">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">Who it is for</p>
            <h2 id="audience-title" className="display-2">
              People who want a handle on the everyday.
            </h2>
            <p className="lede">
              MoniDey starts with monthly money in Nigeria, where naira is the everyday currency.
              The approach travels: understanding, limits and progress are not local ideas.
            </p>
          </Reveal>

          <div className="roadmap">
            {aboutContent.audience.map((group, index) => (
              <Reveal as="article" className="roadmap__col" key={group.title} delay={index * 0.06}>
                <span className="feature-block__index num">{String(index + 1).padStart(2, "0")}</span>
                <h3 style={{ marginTop: "0.5rem" }}>{group.title}</h3>
                <p style={{ marginTop: "0.4rem" }}>{group.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="editor-note" style={{ marginTop: "2rem" }} role="note">
              <Info />
              <p>{aboutContent.editorialNote}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta
        title="Grow with a clearer view."
        copy="If MoniDey sounds like the relationship you want with your money, ask for early access."
        secondaryHref="/features"
        secondaryLabel="Explore features"
      />
    </>
  );
}
