// "About Visionary AI" — story, mission, team.

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineSparkles, HiOutlineArrowRight } from "react-icons/hi";

import ThemeGlow from "../../components/common/ThemeGlow";
import { fadeIn, staggerContainer } from "../../utils/motionVariants";

import workspace from "../../assets/about/workspace.jpg";
import team from "../../assets/about/team-photo.jpg";
import mission from "../../assets/about/mission.jpg";

const VALUES = [
  {
    title: "Boundless creativity",
    description:
      "Every prompt deserves a beautiful answer — no matter how unconventional.",
  },
  {
    title: "Quality without compromise",
    description: "We sweat the details so your work speaks for itself.",
  },
  {
    title: "Built for creators",
    description:
      "Designers, writers, hobbyists — we're shaped by your feedback every day.",
  },
];

const AboutPage = () => {
  return (
    <div className="relative pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <ThemeGlow />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full text-sm font-medium border border-[var(--color-violet-glow)]/40 text-[var(--color-violet-soft)]"
            style={{ background: "rgba(168, 85, 247, 0.10)" }}
          >
            <HiOutlineSparkles className="text-[var(--color-cyan-glow)]" />
            About Visionary AI
          </motion.span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 max-w-3xl mx-auto">
            We turn imagination into{" "}
            <span className="text-gradient">image.</span>
          </h1>
          <p className="text-base sm:text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
            Built by creators for creators — a platform where a single sentence
            can become a stunning piece of art.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer(0.15)}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
        >
          <motion.div variants={fadeIn("right")}>
            <div className="relative rounded-3xl overflow-hidden border border-[var(--color-border-soft)]">
              <img src={mission} alt="Our mission" className="w-full h-auto" />
            </div>
          </motion.div>
          <motion.div variants={fadeIn("left")}>
            <span className="inline-block mb-3 text-sm uppercase tracking-widest text-[var(--color-cyan-glow)]">
              Our mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-5">
              Make AI art{" "}
              <span className="text-gradient">accessible to everyone.</span>
            </h2>
            <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
              We believe everyone deserves a creative outlet — regardless of
              technical skill, art training, or budget. With Visionary AI, you
              type, we paint.
            </p>
            <p className="text-[var(--color-text-muted)] leading-relaxed">
              Whether you're a professional designer or someone trying AI art
              for the first time, our tools meet you where you are and grow with
              you.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            What we <span className="text-gradient">believe</span>.
          </h2>
          <p className="text-[var(--color-text-muted)]">
            Three values guide every decision we make.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer(0.12)}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              variants={fadeIn("up", i * 0.05)}
              whileHover={{ y: -6 }}
              className="card p-6 sm:p-8 text-center"
            >
              <div
                className="mx-auto mb-4 w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(168,85,247,0.18), rgba(236,72,153,0.18))",
                  color: "var(--color-violet-glow)",
                }}
              >
                <HiOutlineSparkles />
              </div>
              <h3 className="text-lg font-bold mb-2">{v.title}</h3>
              <p className="text-sm text-[var(--color-text-muted)]">
                {v.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Workspace */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden border border-[var(--color-border-soft)] relative"
        >
          <img src={workspace} alt="Our workspace" className="w-full h-auto" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-deep)] via-transparent" />
        </motion.div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
        >
          <div>
            <span className="inline-block mb-3 text-sm uppercase tracking-widest text-[var(--color-magenta-glow)]">
              Our team
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-5">
              A small team with a{" "}
              <span className="text-gradient">big imagination.</span>
            </h2>
            <p className="text-[var(--color-text-muted)] leading-relaxed mb-6">
              We're designers, engineers, and artists obsessed with making
              creative tools that feel magical. Hello from our studio — we can't
              wait to see what you create.
            </p>
            <Link to="/generate" className="btn-primary group">
              Start Creating
              <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="relative rounded-3xl overflow-hidden border border-[var(--color-border-soft)]">
            <img src={team} alt="Our team" className="w-full h-auto" />
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default AboutPage;
