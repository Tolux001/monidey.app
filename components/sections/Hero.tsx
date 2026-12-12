import Link from "next/link";
import { BudgetsPhone, DashboardPhone } from "@/components/product/PhoneScreens";
import { Principles } from "@/components/sections/Principles";
import { ArrowDownLeft, ArrowRight, Check, Target } from "@/components/ui/Icons";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true" />
      <div className="hero__grid-lines" aria-hidden="true" />

      <div className="container">
        <div className="hero__inner">
          <div className="hero__copy">
            <p className="eyebrow hero-enter" style={{ animationDelay: "0.05s" }}>
              Personal finance, made clearer.
            </p>
            <h1
              id="hero-title"
              className="hero__title hero-enter"
              style={{ animationDelay: "0.12s" }}
            >
              Your money deserves a <span className="highlight">better plan.</span>
            </h1>
            <p className="hero__lede hero-enter" style={{ animationDelay: "0.2s" }}>
              Understand your spending, stay intentional with your budget, and make meaningful
              progress toward the things that matter.
            </p>
            <div className="hero__actions hero-enter" style={{ animationDelay: "0.27s" }}>
              <Link href="/early-access" className="btn">
                Get early access
                <ArrowRight />
              </Link>
              <Link href="/features" className="btn btn--ghost">
                Explore MoniDey
              </Link>
            </div>
            <p className="hero__meta hero-enter" style={{ animationDelay: "0.33s" }}>
              <span>
                <Check /> Monthly budgets in naira
              </span>
              <span>
                <Check /> Early access requests are open
              </span>
            </p>
          </div>

          <div className="hero__stage hero-enter-stage">
            <div className="stage">
              <div className="stage__phones">
                <div className="stage__slot stage__slot--back">
                  <BudgetsPhone />
                </div>
                <div className="stage__slot stage__slot--main">
                  <DashboardPhone />
                </div>

                <div className="stage__floats">
                  <div className="float-card float-card--a">
                    <span className="float-card__icon">
                      <Target />
                    </span>
                    <div>
                      <span>Food &amp; groceries</span>
                      <b className="num">₦12,500 left</b>
                    </div>
                  </div>

                  <div className="float-card float-card--b">
                    <span className="float-card__icon">
                      <ArrowDownLeft />
                    </span>
                    <div>
                      <span>November net</span>
                      <b className="num">+₦167,600</b>
                    </div>
                  </div>
                </div>
              </div>
              <p className="stage__caption">Product preview · sample data</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <Principles />
      </div>
    </section>
  );
}
