import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "../components/Nav";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Kgotlelelo Mokwana" },
      { name: "description", content: "Resume and professional experience of Kgotlelelo Mokwana." },
      { property: "og:title", content: "Resume — Kgotlelelo Mokwana" },
      { property: "og:description", content: "Resume and professional experience." },
    ],
  }),
  component: Resume,
});

function Resume() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Resume</h1>
        <p className="text-muted-foreground mb-6">Kgotlelelo Mokwana · Full Stack Developer</p>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Profile</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Aspiring Computer Scientist and third-year BSc Computer Science student at the
            University of the Witwatersrand with a strong interest in cybersecurity and
            cloud-based technologies. Experienced in programming, Android app development, and web
            development using HTML, CSS, JavaScript, and Microsoft Azure cloud services. Seeking
            internship or graduate opportunities to apply technical skills, gain industry
            experience, and contribute to innovative technology solutions.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Experience</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between">
                <h3 className="font-medium">Career Champion</h3>
                <span className="text-sm text-muted-foreground">Moshal Programme</span>
              </div>
              <p className="text-sm text-muted-foreground">Johannesburg</p>
              <p className="mt-2 text-sm">
                Assigned to source and share relevant job and internship vacancies for Computer
                Science students within the Moshal community, helping connect peers with industry
                opportunities.
              </p>
            </div>
            <div>
              <div className="flex justify-between">
                <h3 className="font-medium">1st Years IT Trainer</h3>
                <span className="text-sm text-muted-foreground">Moshal Programme</span>
              </div>
              <p className="text-sm text-muted-foreground">Johannesburg</p>
              <p className="mt-2 text-sm">
                Tasked with equipping first-year students with the necessary skills to navigate
                their laptops and ease their transition into university life.
              </p>
            </div>
            <div>
              <div className="flex justify-between">
                <h3 className="font-medium">Intern, Quantify Your Future</h3>
                <span className="text-sm text-muted-foreground">Jan 2026 — Feb 2026</span>
              </div>
              <p className="text-sm text-muted-foreground">Virtual</p>
              <p className="mt-2 text-sm">
                Peer-to-peer collaboration and teamwork, attending master classes on Machine
                Learning, Data Cleaning, Data Visualisation, Model Building, and Risk Analysis.
                Engaged in projects on each masterclass topic in partnership with ABSA, FirstRand,
                Nedbank, Standard Bank, and FNB.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Education</h2>
          <div>
            <div className="flex justify-between">
              <h3 className="font-medium">B.Sc. Computer Science (in progress)</h3>
              <span className="text-sm text-muted-foreground">2024 — Current</span>
            </div>
            <p className="text-sm text-muted-foreground">University of the Witwatersrand</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Relevant coursework: Parallel Computing, Machine Learning, Software Design
            </p>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Strengths</h2>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            <li>Creativity — demonstrated during Quantify Your Future's virtual internship</li>
            <li>Team player — shown across school and internship projects</li>
            <li>Mentorship skills — demonstrated through the Moshal buddy programme</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Activities</h2>
          <p className="text-sm text-muted-foreground">
            Basketball team captain at residence, and enjoys mentoring fellow students through
            peer-support initiatives within the Moshal Programme.
          </p>
        </section>

        <a
          href="/resume.pdf"
          className="inline-flex items-center px-5 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
        >
          Download PDF
        </a>
      </main>
    </div>
  );
}
