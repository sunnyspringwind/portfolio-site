const AboutSection: React.FC = () => (
  <section
    id="about"
    tabIndex={-1}
    className="flex min-h-screen items-center justify-center bg-black px-4 text-white md:px-8 lg:px-16"
  >
    <div className="max-w-3xl text-center">
      <h2 className="mb-4 bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-4xl font-bold text-transparent md:text-6xl">
        About Me
      </h2>
      <p className="mb-4 text-lg">
        I&apos;m <span className="font-semibold text-green-400">Aases Limbu</span> — an
        aspiring full stack developer passionate about building meaningful web
        apps, automation tools, and AI-powered assistants.
      </p>
      <p className="mb-4 text-lg">
        My work spans <span className="text-green-400">frontend design</span> with
        React + Tailwind, <span className="text-green-400">backend development</span>{" "}
        with .NET and PostgreSQL, and crafting intelligent bots with frameworks
        like Rasa.
      </p>
      <p className="mb-4 text-lg">
        I&apos;m fascinated by <span className="text-green-400">automation</span>,{" "}
        <span className="text-green-400">LLMs</span>, and creating assistants that
        blend technology and usability — always exploring, always learning.
      </p>
      <div className="mt-6 flex justify-center gap-4">
        <a
          href="#portfolio"
          className="rounded-xl bg-green-600 px-4 py-2 text-black transition hover:bg-green-500"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="rounded-xl border border-green-600 px-4 py-2 transition hover:bg-green-600 hover:text-black"
        >
          Contact Me
        </a>
      </div>
    </div>
  </section>
);

export default AboutSection;
