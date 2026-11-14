import { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";
import { Reveal, RevealGroup, RevealItem } from "./components/Reveal";
import leftPhoneScreen from "./assets/simulator_screenshot_1.png";
import rightPhoneScreen from "./assets/simulator_screenshot_2.png";
import centerPhoneScreen from "./assets/vid_screen_record_calera.mp4";

function AnimatedUnderline({
  children,
  color = "#2E7D32",
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <span className="animated-underline-wrapper">
      {children}
      <svg
        className="underline-svg"
        viewBox="0 0 200 14"
        fill="none"
        preserveAspectRatio="none">
        <motion.path
          d="M 3 10 C 50 3, 145 2, 197 9"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </span>
  );
}

type ScreenName = "home" | "meal" | "nutrition" | "party" | "activity";

function PhoneMockup({
  screen,
  className = "",
}: {
  screen: ScreenName;
  className?: string;
}) {
  return (
    <div className={`phone-frame ${className}`}>
      <div className="phone-speaker" />
      <div className="phone-screen">
        <div className="app-status-bar">
          <span>9:41</span>
          <span>•••</span>
        </div>
        <div className="app-nav-bar">
          <strong>Calera</strong>
          <span className="app-avatar-circle">A</span>
        </div>
        {screen === "home" && <HomeScreen />}
        {screen === "meal" && <MealScreen />}
        {screen === "nutrition" && <NutritionScreen />}
        {screen === "party" && <PartyScreen />}
        {screen === "activity" && <ActivityScreen />}
      </div>
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="app-body-content">
      <p className="app-kicker-text">MONDAY, SEPTEMBER 23</p>
      <h3 className="app-body-title">
        Good morning,
        <br />
        <b>Alex</b>
      </h3>
      <div className="calorie-ring-circle">
        <div className="calorie-ring-inner">
          <strong>1,640</strong>
          <small>of 2,000 kcal</small>
        </div>
      </div>
      <div className="macro-legend-row">
        <span>
          <i className="macro-dot" style={{ background: "#FFA726" }} />
          Protein <b style={{ color: "#000" }}>82g</b>
        </span>
        <span>
          <i className="macro-dot" style={{ background: "#2EC4B6" }} />
          Carbs <b style={{ color: "#000" }}>140g</b>
        </span>
        <span>
          <i className="macro-dot" style={{ background: "#FF6448" }} />
          Fat <b style={{ color: "#000" }}>48g</b>
        </span>
      </div>
    </div>
  );
}

function MealScreen() {
  return (
    <div className="app-body-content">
      <p className="app-kicker-text">TODAY'S MEAL PLAN</p>
      <h3 className="app-body-title">
        Today's
        <br />
        <b>meal plan</b>
      </h3>
      <div className="meal-list-row">
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "#FFE0B2",
            display: "grid",
            placeItems: "center",
            fontSize: 14,
          }}>
          🥗
        </div>
        <div style={{ flex: 1, textAlign: "left" }}>
          <b>Grilled chicken bowl</b>
          <small>Lunch · 520 kcal</small>
          <span>42g protein</span>
        </div>
        <strong style={{ color: "#90A4AE" }}>›</strong>
      </div>
      <div className="meal-list-row">
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "#E0F7FA",
            display: "grid",
            placeItems: "center",
            fontSize: 14,
          }}>
          🥑
        </div>
        <div style={{ flex: 1, textAlign: "left" }}>
          <b>Avocado toast</b>
          <small>Breakfast · 380 kcal</small>
          <span>14g protein</span>
        </div>
        <strong style={{ color: "#90A4AE" }}>›</strong>
      </div>
      <div className="meal-list-row">
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "#FFEBEE",
            display: "grid",
            placeItems: "center",
            fontSize: 14,
          }}>
          🍝
        </div>
        <div style={{ flex: 1, textAlign: "left" }}>
          <b>Tomato pasta</b>
          <small>Dinner · 640 kcal</small>
          <span>22g protein</span>
        </div>
        <strong style={{ color: "#90A4AE" }}>›</strong>
      </div>
    </div>
  );
}

function NutritionScreen() {
  return (
    <div className="app-body-content">
      <p className="app-kicker-text">TODAY'S NUTRITION</p>
      <h3 className="app-body-title">
        More than
        <br />
        <b>just calories.</b>
      </h3>
      <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 7,
              color: "#90A4AE",
            }}>
            <span>Protein</span> <b style={{ color: "#000" }}>82g</b>
          </div>
          <div
            style={{
              height: 6,
              borderRadius: 6,
              background: "#F1F5F9",
              marginTop: 4,
              overflow: "hidden",
            }}>
            <div
              style={{
                height: "100%",
                width: "75%",
                background: "#FFA726",
                borderRadius: 6,
              }}
            />
          </div>
        </div>
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 7,
              color: "#90A4AE",
            }}>
            <span>Carbohydrates</span> <b style={{ color: "#000" }}>140g</b>
          </div>
          <div
            style={{
              height: 6,
              borderRadius: 6,
              background: "#F1F5F9",
              marginTop: 4,
              overflow: "hidden",
            }}>
            <div
              style={{
                height: "100%",
                width: "64%",
                background: "#2EC4B6",
                borderRadius: 6,
              }}
            />
          </div>
        </div>
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 7,
              color: "#90A4AE",
            }}>
            <span>Fat</span> <b style={{ color: "#000" }}>48g</b>
          </div>
          <div
            style={{
              height: 6,
              borderRadius: 6,
              background: "#F1F5F9",
              marginTop: 4,
              overflow: "hidden",
            }}>
            <div
              style={{
                height: "100%",
                width: "48%",
                background: "#FF6448",
                borderRadius: 6,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PartyScreen() {
  return (
    <div className="app-body-content">
      <p className="app-kicker-text">PARTY TRACKING</p>
      <h3 className="app-body-title">
        Better together,
        <br />
        <b>every day.</b>
      </h3>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          margin: "14px 0",
        }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: "#3897FF",
            color: "#FFF",
            fontSize: 10,
            fontWeight: 700,
            display: "grid",
            placeItems: "center",
          }}>
          A
        </div>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: "#F44380",
            color: "#FFF",
            fontSize: 10,
            fontWeight: 700,
            display: "grid",
            placeItems: "center",
            marginLeft: -14,
            border: "2px solid #FFF",
          }}>
          J
        </div>
        <small style={{ fontSize: 8, color: "#90A4AE", fontWeight: 600 }}>
          Alex + Jamie
        </small>
      </div>
      <div
        style={{
          background: "#F7F9F6",
          padding: 10,
          borderRadius: 10,
          fontSize: 8,
        }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 6,
          }}>
          <span>You</span> <b style={{ color: "#3897FF" }}>82%</b>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Jamie</span> <b style={{ color: "#F44380" }}>74%</b>
        </div>
      </div>
    </div>
  );
}

function ActivityScreen() {
  return (
    <div className="app-body-content">
      <p className="app-kicker-text">YOUR PROGRESS</p>
      <h3 className="app-body-title">
        Small steps,
        <br />
        <b>real change.</b>
      </h3>
      <div style={{ height: 100, position: "relative", marginTop: 14 }}>
        <svg
          viewBox="0 0 260 100"
          preserveAspectRatio="none"
          style={{ width: "100%", height: "100%" }}>
          <path
            d="M3 75 C25 68, 35 42, 57 58 S92 80, 115 38 S144 58, 166 41 S200 65, 222 28 S240 25, 258 14"
            fill="none"
            stroke="#2E7D32"
            strokeWidth="3"
          />
        </svg>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 7,
          color: "#90A4AE",
          marginTop: 6,
        }}>
        <span>Sep 17</span>
        <span>Today</span>
      </div>
    </div>
  );
}

export default function App() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqItems = [
    {
      q: "What is Calera?",
      a: "Calera is a modern nutrition and calorie tracking app designed to help you understand your eating habits with zero clutter.",
    },
    {
      q: "How does calorie tracking work?",
      a: "Log your meals in seconds and Calera automatically calculates your calories and macronutrients against your personalized daily goals.",
    },
    {
      q: "Can I track protein, carbs, and fat?",
      a: "Yes! Calera provides detailed breakdowns for protein, carbohydrates, and fat so you can balance your nutrition effectively.",
    },
    {
      q: "What is Party Tracking?",
      a: "Party Tracking lets you share your daily nutrition journey with a partner, friend, or roommate without turning it into a stressful competition.",
    },
    {
      q: "Can I use Calera with another person?",
      a: "Absolutely. Connect with another person to share daily progress streaks and keep each other motivated.",
    },
    {
      q: "What is included in Calera Premium?",
      a: "Calera Premium unlocks detailed macro insights, custom meal planning, advanced activity trends, and unlimited Party Tracking connections.",
    },
  ];

  return (
    <main className="calera-page">
      {/* Seamless Ambient Page Glow System */}
      <div className="page-glow page-glow--hero-top" />
      <div className="page-glow page-glow--hero-bottom" />
      <div className="page-glow page-glow--party" />
      <div className="page-glow page-glow--bottom" />

      {/* Floating Centered Pill Navbar — Animates on mount */}
      <div className="navbar-wrapper">
        <motion.nav
          className="navbar-pill"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}>
          <a className="brand-logo" href="#top">
            <span className="brand-mark">C</span>
            calera
          </a>
          <div className="nav-links">
            <a href="#product">Product</a>
            <a href="#features">Features</a>
            <a href="#party">Party Tracking</a>
            <a href="#premium">Premium</a>
            <a href="#faq">FAQ</a>
          </div>
          <a className="nav-cta" href="#download">
            Download app <span>↗</span>
          </a>
        </motion.nav>
      </div>

      {/* Hero Section — Animates on mount */}
      <section className="hero-section" id="top">
        <div className="container">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}>
            <p className="eyebrow">SMARTER NUTRITION</p>
            <h1 className="hero-title">
              Your nutrition.
              <br />
              <em>
                Made beautifully{" "}
                <AnimatedUnderline color="#2E7D32">simple.</AnimatedUnderline>
              </em>
            </h1>
            <p className="hero-subtitle">
              Track calories, understand your nutrition,
              <br />
              and make progress with Calera.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href="#download">
                Download Calera <span>↗</span>
              </a>
              <a className="btn-text" href="#product">
                Explore Calera <span>↓</span>
              </a>
            </div>
          </motion.div>

          {/* 3-Phone Hero Visual Composition — Animates on mount */}
          <div className="hero-phones-grid">
            <motion.div
              className="hero-phone-arrival hero-phone-arrival--left"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.25, 0.1, 0.25, 1],
              }}>
              <img
                className="hero-phone-screen hero-phone-screen--side phone-side-left"
                src={leftPhoneScreen}
                alt="Calera body metrics setup screen"
              />
            </motion.div>

            <motion.div
              className="hero-phone-arrival hero-phone-arrival--center"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}>
              <video
                className="hero-phone-screen hero-phone-screen--center"
                src={centerPhoneScreen}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Calera app screen recording"
              />
            </motion.div>

            <motion.div
              className="hero-phone-arrival hero-phone-arrival--right"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.3,
                ease: [0.25, 0.1, 0.25, 1],
              }}>
              <img
                className="hero-phone-screen hero-phone-screen--side phone-side-right"
                src={rightPhoneScreen}
                alt="Calera nutrition goals screen"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statement Section — Scroll Triggered (Delay 0.0s) */}
      <section className="statement-section" id="product">
        <Reveal delay={0}>
          <p className="eyebrow">THE CALERA WAY</p>
          <h2>
            <AnimatedUnderline color="#000000">
              Less tracking.
            </AnimatedUnderline>
            <br />
            <span style={{ color: "#90A4AE" }}>More understanding.</span>
          </h2>
          <p>
            Everything you need to build a healthier relationship with food, in
            one calm and considered place.
          </p>
        </Reveal>
      </section>

      {/* Feature Sections */}
      <div id="features">
        {/* Feature Section 1: Calorie Tracking — Scroll Triggered (Delay 0.1s) */}
        <section className="feature-section-block">
          <div className="container">
            <div className="feature-grid-layout">
              <Reveal className="feature-copy-col" delay={0.1}>
                <p className="eyebrow">CALORIE TRACKING</p>
                <h2>
                  Know your calories.
                  <br />
                  <span style={{ color: "#90A4AE" }}>
                    Without the{" "}
                    <AnimatedUnderline color="#2E7D32">
                      complexity.
                    </AnimatedUnderline>
                  </span>
                </h2>
                <p>
                  Calera turns daily calorie tracking into a simple, clear view
                  of what you've eaten and what remains.
                </p>
              </Reveal>

              <div className="feature-visual-col">
                <Reveal delay={0.15}>
                  <PhoneMockup screen="home" className="phone-center" />
                </Reveal>
                {/* Layered floating card: fades/slides in 0.15s after phone */}
                <Reveal
                  delay={0.3}
                  yOffset={20}
                  className="floating-card"
                  style={{
                    bottom: "80px",
                    left: "-10px",
                    transform: "rotate(-4deg)",
                  }}>
                  <span>
                    <i style={{ background: "#2E7D32" }} /> Today's calories
                  </span>
                  <strong>1,640 kcal</strong>
                  <small>82% of daily goal</small>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Section 2: Nutrition Insights — Scroll Triggered (Delay 0.0s) */}
        <section className="feature-section-block">
          <div className="container">
            <div className="feature-grid-layout reverse">
              <div className="feature-visual-col">
                <Reveal delay={0.1}>
                  <PhoneMockup screen="nutrition" className="phone-center" />
                </Reveal>
                {/* Layered macro stack: staggered children */}
                <RevealGroup
                  className="macro-stack-column"
                  delay={0.25}
                  staggerDelay={0.1}>
                  <RevealItem className="floating-card">
                    <span>
                      <i style={{ background: "#FFA726" }} /> Protein
                    </span>
                    <strong>42g</strong>
                  </RevealItem>
                  <RevealItem className="floating-card">
                    <span>
                      <i style={{ background: "#2EC4B6" }} /> Carbs
                    </span>
                    <strong>48g</strong>
                  </RevealItem>
                  <RevealItem className="floating-card">
                    <span>
                      <i style={{ background: "#FF6448" }} /> Fat
                    </span>
                    <strong>18g</strong>
                  </RevealItem>
                </RevealGroup>
              </div>

              <Reveal className="feature-copy-col" delay={0}>
                <p className="eyebrow">NUTRITION INSIGHTS</p>
                <h2>
                  Calories tell one story.
                  <br />
                  <span style={{ color: "#90A4AE" }}>
                    Nutrition tells the rest.
                  </span>
                </h2>
                <p>
                  See the balance behind your numbers, with the nutrients that
                  help you feel your best.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Feature Section 3: Meal Plan — Scroll Triggered (Delay 0.1s) */}
        <section className="feature-section-block">
          <div className="container">
            <div className="feature-grid-layout">
              <Reveal className="feature-copy-col" delay={0.1}>
                <p className="eyebrow">MEAL PLAN</p>
                <h2>
                  Know what to eat
                  <br />
                  <span style={{ color: "#90A4AE" }}>
                    before you're hungry.
                  </span>
                </h2>
                <p>
                  Plan meals that fit your day. From the first bite to the last,
                  Calera keeps the next choice clear.
                </p>
              </Reveal>

              <div className="feature-visual-col">
                <Reveal delay={0.15}>
                  <PhoneMockup screen="meal" className="phone-center" />
                </Reveal>
                <Reveal
                  delay={0.3}
                  yOffset={20}
                  className="floating-card"
                  style={{
                    bottom: "60px",
                    right: "-10px",
                    transform: "rotate(4deg)",
                    width: "200px",
                  }}>
                  <span>
                    <i style={{ background: "#2E7D32" }} /> Up next
                  </span>
                  <strong>Grilled chicken bowl</strong>
                  <small>520 kcal · 42g protein</small>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Feature Section 4: Party Tracking — Scroll Triggered (Delay 0.0s) */}
      <section className="feature-section-block" id="party">
        <div className="container">
          <div className="feature-grid-layout reverse">
            <div className="feature-visual-col">
              <Reveal delay={0.1}>
                <PhoneMockup screen="party" className="phone-center" />
              </Reveal>
              <Reveal
                delay={0.25}
                yOffset={20}
                className="floating-card"
                style={{ top: "100px", right: "0px", width: "210px" }}>
                <div className="party-avatar-pair">
                  <div className="avatar-blue-circle">A</div>
                  <div className="avatar-pink-circle">J</div>
                </div>
                <span>
                  <i style={{ background: "#00C98B" }} /> Party progress
                </span>
                <strong>2 people connected</strong>
                <small>You 82% · Jamie 74%</small>
              </Reveal>
            </div>

            <Reveal className="feature-copy-col" delay={0}>
              <p className="eyebrow">PARTY TRACKING</p>
              <h2>
                Better habits
                <br />
                <span style={{ color: "#90A4AE" }}>
                  are{" "}
                  <AnimatedUnderline color="#3897FF">
                    better together.
                  </AnimatedUnderline>
                </span>
              </h2>
              <p>
                Share the journey without turning it into a competition. Stay
                connected to the person who keeps you going.
              </p>
              <a
                href="#download"
                style={{
                  display: "inline-block",
                  marginTop: 16,
                  borderBottom: "1px solid #CBD5E1",
                  paddingBottom: 2,
                  fontWeight: 600,
                  fontSize: "0.9rem",
                }}>
                Discover Party Tracking <span>↗</span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Feature Section 5: Progress — Scroll Triggered (Delay 0.1s) */}
      <section className="feature-section-block">
        <div className="container">
          <div className="feature-grid-layout">
            <Reveal className="feature-copy-col" delay={0.1}>
              <p className="eyebrow">YOUR PROGRESS</p>
              <h2>
                See the habits
                <br />
                <span style={{ color: "#90A4AE" }}>behind your numbers.</span>
              </h2>
              <p>
                Look back with clarity. Small, consistent choices become a
                picture of real change over time.
              </p>
            </Reveal>

            <div className="feature-visual-col">
              <Reveal delay={0.15}>
                <PhoneMockup screen="activity" className="phone-center" />
              </Reveal>
              <Reveal
                delay={0.3}
                yOffset={20}
                className="floating-card"
                style={{
                  bottom: "80px",
                  left: "-10px",
                  transform: "rotate(-3deg)",
                }}>
                <span>
                  <i style={{ background: "#2E7D32" }} /> Weekly average
                </span>
                <strong>1,782 kcal</strong>
                <small style={{ color: "#2E7D32" }}>↓ 8% from last week</small>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase / Premium — Scroll Triggered (Delay 0.0s) */}
      <section className="showcase-section" id="premium">
        <div className="container">
          <Reveal delay={0}>
            <p className="eyebrow">ALL IN ONE PLACE</p>
            <h2
              style={{
                fontSize: "3rem",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: "#000000",
                margin: "12px 0 20px",
              }}>
              Nutrition, with
              <br />
              <span style={{ color: "#90A4AE" }}>
                <AnimatedUnderline color="#000000">
                  room to grow.
                </AnimatedUnderline>
              </span>
            </h2>
            <p
              style={{
                maxWidth: "440px",
                margin: "0 auto 32px",
                color: "#64748B",
                fontSize: "1.05rem",
                lineHeight: 1.6,
              }}>
              Calera Premium gives your everyday choices a little more room to
              become a lifestyle.
            </p>
            <a className="btn-primary" href="#download">
              Explore Premium <span>↗</span>
            </a>
          </Reveal>

          <RevealGroup
            className="showcase-phones-wrapper"
            delay={0.2}
            staggerDelay={0.12}>
            <RevealItem>
              <PhoneMockup screen="home" className="phone-side-left" />
            </RevealItem>
            <RevealItem>
              <PhoneMockup screen="meal" className="phone-center" />
            </RevealItem>
            <RevealItem>
              <PhoneMockup screen="nutrition" className="phone-side-right" />
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* FAQ Accordion Section — Scroll Triggered (Delay 0.1s) */}
      <section className="faq-section" id="faq">
        <div className="container">
          <div className="faq-grid-layout">
            <Reveal className="faq-heading" delay={0.1}>
              <p className="eyebrow">QUESTIONS, ANSWERED</p>
              <h2>Questions?</h2>
              <a href="mailto:hello@calera.app">
                Contact us <span>↗</span>
              </a>
            </Reveal>

            <RevealGroup
              className="faq-list-container"
              delay={0.15}
              staggerDelay={0.08}>
              {faqItems.map((item, index) => (
                <RevealItem key={index} className="faq-item-row">
                  <button
                    className="faq-item-button"
                    onClick={() =>
                      setOpenFaqIndex(openFaqIndex === index ? null : index)
                    }>
                    <span>{item.q}</span>
                    <span className="faq-icon-mark">
                      {openFaqIndex === index ? "−" : "+"}
                    </span>
                  </button>
                  {openFaqIndex === index && (
                    <div className="faq-answer-body">{item.a}</div>
                  )}
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Footer Section — Scroll Triggered (Delay 0.0s) */}
      <footer className="footer-section" id="download">
        <Reveal className="container" delay={0}>
          <h1 className="footer-brand-title">calera</h1>
          <p className="footer-subtitle-text">
            Smarter nutrition,
            <br />
            beautifully simple.
          </p>
          <a
            className="btn-primary"
            href="mailto:hello@calera.app"
            style={{ marginBottom: 60 }}>
            Get Calera <span>↗</span>
          </a>

          <div className="footer-bar">
            <span>© 2026 Calera</span>
            <div className="footer-bar-links">
              <a href="#product">Product</a>
              <a href="#features">Features</a>
              <a href="#party">Party Tracking</a>
              <a href="#faq">FAQ</a>
              <a href="#top">Privacy</a>
              <a href="#top">Terms</a>
            </div>
          </div>
        </Reveal>
      </footer>
    </main>
  );
}
