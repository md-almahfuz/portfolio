import "./App.css";

function App() {
  return (
    <div className="bg-base-200 min-h-screen text-base-content">
      {/* Header */}
      <header className="bg-primary text-primary-content py-6 shadow-md">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold">Mohammad Al Mahfuz</h1>
          <p className="text-lg mt-2">
            Senior IT Systems, Network & Datacentre Engineer | Full-Stack
            JavaScript Developer
          </p>
          <p className="mt-2">
            <a
              href="mailto:almahfuz@gmail.com"
              className="underline hover:text-secondary"
            >
              almahfuz@gmail.com
            </a>{" "}
            | 📞 0467 738 236
          </p>

          {/* Download Resume Button */}
          <a
            href="/resources/Mohammad_Al_Mahfuz_Resume.pdf"
            download
            className="btn btn-secondary mt-4"
          >
            📄 Download My Resume
          </a>
        </div>
      </header>

      {/* Intro Section */}
      <section className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-3xl font-semibold mb-4">Welcome to My Portfolio</h2>
        <p className="max-w-3xl mx-auto text-lg">
          I’m a passionate <strong>Senior IT Engineer</strong> at Google with
          over 12 years of experience in Systems Administration, Networking,
          Cloud, and Data Centre Management. I’m also expanding my skills into{" "}
          <strong>Full-Stack JavaScript Development</strong>, building scalable
          and user-friendly web applications with the MERN stack.
        </p>
      </section>

      {/* Web Development Skills */}
      <section className="bg-base-100 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">
            💻 Full-Stack Web Development
          </h2>
          <p className="text-center max-w-3xl mx-auto mb-8">
            I build robust, high-performance web apps using modern JavaScript
            frameworks and cloud platforms.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "React.js, Next.js & Vue.js – Interactive SPAs and SSR apps",
              "Node.js & Express.js – RESTful APIs and backend servers",
              "MongoDB & Firebase – NoSQL and real-time databases",
              "HTML5, CSS3, TypeScript – Responsive front-end design",
              "TailwindCSS & Bootstrap – Clean, mobile-first UIs",
              "Git, GitHub, Vercel, Netlify – Version control & CI/CD",
              "API Integration & JWT Auth – Secure full-stack systems",
              "Performance Optimization – Caching, lazy loading, testing",
            ].map((skill, index) => (
              <div key={index} className="card bg-base-200 shadow-md p-6">
                <p>{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IT Infrastructure Skills */}
      <section className="py-12 bg-base-200">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">
            🏢 IT Infrastructure & Cloud Engineering
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Corporate Data Centre Operations (Google Cloud)",
              "System & Network Engineering – CCNP-level",
              "Firewall & Security Management – Palo Alto, Cisco, WatchGuard",
              "Virtualization – VMware, Hyper-V, Citrix",
              "Cloud Infrastructure – Google, Azure, AWS",
              "Backup, DR & Monitoring – VEEM, Symantec, SolarWinds",
              "IT Security & Compliance (EHS Champion at Google)",
              "Project & Vendor Management – Infrastructure Turnup",
            ].map((skill, index) => (
              <div key={index} className="card bg-base-100 shadow-md p-6">
                <p>{skill}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-12 bg-base-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">
            💼 Professional Experience
          </h2>
          <div className="timeline timeline-vertical">
            <div className="timeline-item">
              <div className="timeline-middle text-primary">⚡</div>
              <div className="timeline-end mb-10">
                <div className="card bg-base-200 shadow-md p-6">
                  <h3 className="font-bold text-xl">
                    Google Australia – Data Centre Technician L3
                  </h3>
                  <p className="text-sm text-gray-500">Jan 2021 – Present</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>Led Melbourne Google Cloud Region deployments.</li>
                    <li>
                      Oversaw Data Centre operations, vendor management, and
                      turnups.
                    </li>
                    <li>EHS Champion ensuring safety and compliance.</li>
                  </ul>
                </div>
              </div>
              <hr />
            </div>

            <div className="timeline-item">
              <div className="timeline-middle text-secondary">💡</div>
              <div className="timeline-end mb-10">
                <div className="card bg-base-200 shadow-md p-6">
                  <h3 className="font-bold text-xl">
                    healthAbility & Carrington Health – Senior Network & Systems
                    Engineer
                  </h3>
                  <p className="text-sm text-gray-500">Mar 2020 – Jan 2021</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>
                      Migrated 300+ mailboxes to Office 365, virtualized servers
                      in Azure.
                    </li>
                    <li>
                      Deployed secure Wi-Fi and Teams integration across all
                      sites.
                    </li>
                    <li>
                      Implemented monitoring and automated onboarding systems.
                    </li>
                  </ul>
                </div>
              </div>
              <hr />
            </div>

            <div className="timeline-item">
              <div className="timeline-middle text-accent">🖥️</div>
              <div className="timeline-end mb-10">
                <div className="card bg-base-200 shadow-md p-6">
                  <h3 className="font-bold text-xl">
                    Your Community Health – Senior Network & Systems
                    Administrator
                  </h3>
                  <p className="text-sm text-gray-500">Mar 2015 – Mar 2020</p>
                  <ul className="list-disc ml-6 mt-2 space-y-1">
                    <li>
                      Hybrid Azure & Office 365 migration and infrastructure
                      upgrade.
                    </li>
                    <li>
                      Implemented unified communication and remote systems.
                    </li>
                    <li>Led IT security audits and DR plans.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="bg-base-200 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 text-center">
            🚀 Recent Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Blood Donation Platform",
                url: "https://aesthetic-tartufo-1f95c1.netlify.app/",
                desc: "A full-stack MERN platform to connect donors and recipients.",
              },
              {
                title: "Modern Hotel Booking",
                url: "https://app.netlify.com/projects/courageous-boba-6080a5/overview",
                desc: "React & Node-based booking system with payment integration.",
              },
              {
                title: "Community Gardening Forum",
                url: "https://inquisitive-kelpie-d69652.netlify.app/",
                desc: "A React & Firebase social platform for gardening communities.",
              },
            ].map((project, index) => (
              <a
                key={index}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="card bg-base-100 shadow-md hover:shadow-xl transition p-6"
              >
                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                <p className="text-sm opacity-80">{project.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="bg-base-100 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">
            🎓 Education & Certifications
          </h2>
          <ul className="space-y-2">
            <li>Bachelor of Computer Science – La Trobe University</li>
            <li>Diploma of Computer Science – La Trobe University</li>
            <li>Diploma in Project Management – NMIT</li>
            <li>Certifications: VCP, CCNA, MCSE, Azure, AWS, CISSP, ISTQB</li>
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-content py-8 text-center">
        <h3 className="text-xl font-semibold mb-2">Let’s Connect</h3>
        <p>
          <a
            href="mailto:almahfuz@gmail.com"
            className="underline hover:text-secondary"
          >
            almahfuz@gmail.com
          </a>{" "}
          | 📞 0467 738 236
        </p>
        <div className="flex justify-center gap-4 mt-4">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm"
          >
            Facebook
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm"
          >
            GitHub
          </a>
        </div>
        <p className="mt-4 text-sm opacity-80">
          © {new Date().getFullYear()} Mohammad Al Mahfuz. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
