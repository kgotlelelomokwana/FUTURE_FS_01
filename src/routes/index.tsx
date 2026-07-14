import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Nav } from "../components/Nav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kgotlelelo Mokwana — Full Stack Developer" },
      {
        name: "description",
        content:
          "Personal portfolio of Kgotlelelo Mokwana — BSc Computer Science student at Wits University, showcasing full stack and machine learning projects.",
      },
      { property: "og:title", content: "Kgotlelelo Mokwana — Full Stack Developer" },
      {
        property: "og:description",
        content: "Full stack development and machine learning projects.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  // Smooth-scroll to hash on initial load (e.g. arriving from /resume with #contact)
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const el = document.getElementById(hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }, []);

  return (
    <div className="relative min-h-screen text-foreground">
      {/* Ambient background photo, dimmed and blurred behind a glass overlay */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <img
          src="/profile.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-top opacity-20 blur-md scale-110"
        />
        <div className="absolute inset-0 bg-background/75" />
      </div>

      <Nav />
      <main className="max-w-5xl mx-auto px-6 [&>section]:scroll-mt-20">
        <Section id="home" title="">
          <div className="min-h-[70vh] flex flex-col sm:flex-row items-center gap-10 justify-center">
            <img
              src="/profile.jpg"
              alt="Kgotlelelo Mokwana"
              className="w-48 h-48 sm:w-64 sm:h-64 rounded-full object-cover object-top border-4 border-primary shadow-xl order-1 sm:order-2"
            />
            <div className="flex flex-col gap-4 order-2 sm:order-1 text-center sm:text-left">
              <p className="text-primary font-medium">Hello, I'm</p>
              <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">Kgotlelelo Mokwana</h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                A full stack developer and BSc Computer Science student building thoughtful web
                applications and exploring machine learning for real-world problems.
              </p>
            </div>
          </div>
        </Section>

        <Section id="about" title="About">
          <p className="text-muted-foreground leading-relaxed max-w-3xl">
            I'm a third-year BSc Computer Science student at the University of the Witwatersrand,
            with a focus on full stack web development and machine learning. I've worked on
            production-style projects like a campus marketplace platform and built out ML models
            ranging from decision trees to LightGBM pipelines. Outside of coursework, I run a
            weekly career opportunities newsletter for Moshal Programme scholars as a Career
            Champion, and support first-year students with their transition to university tech
            as an IT Trainer. I'm also exploring entrepreneurship through CropSense AI, an
            agri-tech concept applying computer vision to crop health monitoring, and cybersecurity
            through TryHackMe.
          </p>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {[
              "React",
              "TypeScript / JavaScript",
              "Node.js / Express",
              "Python",
              "Java",
              "Machine Learning",
              "PostgreSQL",
              "Tailwind CSS",
              "Git",
              "REST APIs",
              "OpenMP / MPI",
              "Microsoft Azure",
              "Jest",
            ].map((s) => (
              <div
                key={s}
                className="border border-border rounded-lg px-4 py-3 text-center font-medium bg-background/40"
              >
                {s}
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: "Swapify",
                description:
                  "A campus marketplace platform for students to buy, sell, and trade items. Built the browse/filter system and listing creation flow using React, Vite, Node.js/Express, and PostgreSQL, across three sprints covering trade slot booking, chat, payments, and analytics.",
              },
              {
                title: "CropSense AI",
                description:
                  "An ML-for-agriculture startup concept applying computer vision and satellite imagery to monitor crop health for smallholder farmers across sub-Saharan Africa.",
              },
              {
                title: "Wearable Sensor Kaggle Competition",
                description:
                  "Led a group Kaggle competition pipeline using LightGBM with custom feature engineering on wearable sensor data for a machine learning course project.",
              },
              {
                title: "Web App Penetration Testing (TryHackMe)",
                description:
                  "Explored web application security methodology — reconnaissance, authentication testing, IDOR, and input validation — through a TryHackMe capstone challenge.",
              },
            ].map((p) => (
              <article key={p.title} className="border border-border rounded-lg p-6 bg-background/40">
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{p.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="text-muted-foreground mb-4">Reach out — I'd love to hear from you.</p>
          <a
            href="mailto:kgotlelelomokwana@gmail.com"
            className="inline-flex items-center px-5 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
          >
            kgotlelelomokwana@gmail.com
          </a>
        </Section>
      </main>

      <footer className="border-t border-border mt-16 py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Kgotlelelo Mokwana
      </footer>
    </div>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-20">
      {title && <h2 className="text-3xl font-bold mb-8">{title}</h2>}
      <div className="rounded-2xl border border-border bg-card/50 backdrop-blur-md p-6 sm:p-10 shadow-sm">
        {children}
      </div>
    </section>
  );
}
