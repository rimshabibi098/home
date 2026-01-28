import Image from "next/image"

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-32">

      {/* HERO */}
      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center gap-6">
        <Image
          src="/calm.jpeg"
          alt="Profile"
          width={120}
          height={120}
          className="rounded-full grayscale hover:grayscale-0 transition"
        />
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
          Rimsha Bibi
        </h1>
        <p className="text-slate-600 max-w-xl">
          Frontend Developer focused on crafting clean, elegant,
          and user-friendly web experiences.
        </p>
        <a
          href="#projects"
          className="px-6 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-700 transition"
        >
          View My Work
        </a>
      </section>

      {/* ABOUT */}
      <section id="about" className="space-y-6">
        <h2 className="text-3xl font-semibold">About Me</h2>
        <p className="text-slate-600 max-w-3xl leading-relaxed">
          I’m a frontend developer with a passion for minimal design
          and smooth user experiences. I enjoy building responsive
          websites using modern technologies like Next.js, React,
          and Tailwind CSS.
        </p>

        {/* SKILLS */}
        <div className="flex flex-wrap gap-3 pt-4">
          {[
            "HTML",
            "CSS",
            "JavaScript",
            "TypeScript",
            "React",
            "Next.js",
            "Tailwind CSS",
          ].map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 bg-slate-100 rounded-full text-sm hover:bg-slate-200 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="space-y-10">
        <h2 className="text-3xl font-semibold">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Project Card */}
          <div className="rounded-2xl border p-6 hover:shadow-lg transition">
            <h3 className="font-semibold text-lg">Personal Portfolio</h3>
            <p className="text-slate-600 mt-2">
              A modern portfolio website built using Next.js and Tailwind CSS.
            </p>
            <div className="flex gap-2 mt-4 flex-wrap">
              <span className="text-xs bg-slate-100 px-2 py-1 rounded">Next.js</span>
              <span className="text-xs bg-slate-100 px-2 py-1 rounded">TypeScript</span>
              <span className="text-xs bg-slate-100 px-2 py-1 rounded">Tailwind</span>
            </div>
          </div>

          {/* Project Card */}
          <div className="rounded-2xl border p-6 hover:shadow-lg transition">
            <h3 className="font-semibold text-lg">Landing Page</h3>
            <p className="text-slate-600 mt-2">
              Responsive landing page with clean UI and smooth layout.
            </p>
            <div className="flex gap-2 mt-4 flex-wrap">
              <span className="text-xs bg-slate-100 px-2 py-1 rounded">React</span>
              <span className="text-xs bg-slate-100 px-2 py-1 rounded">CSS</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="space-y-8 max-w-xl">
        <h2 className="text-3xl font-semibold">Contact</h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border rounded-lg px-4 py-3"
          />
          <textarea
            placeholder="Message"
            rows={5}
            className="w-full border rounded-lg px-4 py-3"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-700 transition"
          >
            Send Message
          </button>
        </form>

        {/* SOCIALS */}
        <div className="flex gap-6 text-sm text-slate-600">
          <a href="#" className="hover:text-sky-500 transition">GitHub</a>
          <a href="#" className="hover:text-sky-500 transition">LinkedIn</a>
          <a href="#" className="hover:text-sky-500 transition">Twitter</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-sm text-slate-500 pt-10">
        © {new Date().getFullYear()} Rimsha. All rights reserved.
      </footer>

    </main>
  )
}
