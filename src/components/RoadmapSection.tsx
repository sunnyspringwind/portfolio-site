import {
  ChevronRight,
  Target,
  Clock,
  Wrench,
  Lightbulb,
  CheckCircle,
  Circle,
} from "lucide-react";
import FortuneCookie from "../services/FortuneCookie";

type RoadmapPhase = {
  id: number;
  title: string;
  duration: string;
  goals: string[];
  tools?: string[];
  handsOn?: string[];
  completed?: boolean;
};

const appliedAIRoadmap: RoadmapPhase[] = [
  {
    id: 1,
    title: "Phase 1 — Foundations",
    duration: "2 months",
    goals: [
      "Understand conversational AI basics: intents, entities, slot filling, dialogue management",
      "Learn Rasa concepts: NLU, stories, rules, forms, custom actions",
      "Build simple bots: FAQ bot, form-filling bot",
      "Learn LLM basics: transformer models, common LLM tasks (classification, QA, generation)",
    ],
    tools: [
      "Rasa framework",
      "Hugging Face Transformers (pipeline API)",
      "Python (intermediate)",
    ],
    handsOn: [
      "Build a Rasa bot handling multiple intents and APIs",
      "Use Hugging Face pipeline API for pretrained classification and QA models",
    ],
    completed: true,
  },
  {
    id: 2,
    title: "Phase 2 — Intermediate orchestration",
    duration: "ongoing",
    goals: [
      "Integrate LLMs into bot workflows, augment or replace Rasa intent classifier",
      "Use LLMs for fallback and smart responses",
      "Learn LangChain or equivalent for RAG pipelines and combining knowledge base + LLM",
      "Build lightweight backend APIs with FastAPI or Flask",
    ],
    tools: ["LangChain", "FastAPI or Flask"],
    handsOn: [
      "Upgrade SmartGov bot: external API data, augment Rasa with LLM for complex queries",
    ],
    completed: false,
  },
  {
    id: 3,
    title: "Phase 3 — Advanced application engineering",
    duration: "3-6 months",
    goals: [
      "Master LangChain chains, agents, tools for tool-using bots",
      "Integrate memory and RAG systems for knowledge-augmented bots",
      "Learn deployment and scaling: Docker, CI/CD, model and API versioning",
    ],
    handsOn: [
      "Create assistant answering complex knowledge-base questions with multi-turn conversation",
    ],
    completed: false,
  },
  {
    id: 4,
    title: "Phase 4 — Polishing and beyond",
    duration: "6-∞ so on...",
    goals: [
      "Explore voice integration",
      "Learn monitoring and analytics tools (Rasa X, Botpress analytics)",
      "Study bot failure cases and fallback strategies for robust design",
    ],
    completed: false,
  },
];

const RoadmapSection = () => (
  <section
    id="roadmap"
    tabIndex={-1}
    className="relative min-h-screen bg-black p-6 text-white"
  >
    <div className="mx-auto max-w-5xl">
      <div className="mb-12 text-center">
        <h2 className="my-10 bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-4xl font-bold text-transparent md:mb-4 md:text-6xl">
          Applied AI Learning Journey
        </h2>
        <p className="mx-auto max-w-2xl text-lg text-gray-400">
          A thoughtful progression through conversational AI and LLM integration
        </p>
        <div className="mt-6 flex justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Circle className="h-4 w-4 text-gray-500" aria-hidden="true" />
            <span className="text-gray-400">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-400" aria-hidden="true" />
            <span className="text-gray-400">Completed</span>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute bottom-0 left-8 top-0 w-1 rounded-full bg-gradient-to-b from-gray-800 via-gray-700 to-gray-800" aria-hidden="true" />

        {appliedAIRoadmap.map((phase) => (
          <div key={phase.id} className="relative mb-8">
            <div
              className={`absolute left-6 z-10 h-4 w-4 rounded-full border-4 border-black ${
                phase.completed
                  ? "bg-green-500 ring-4 ring-green-500/20"
                  : "bg-gray-600 ring-2 ring-gray-600/30"
              }`}
              aria-hidden="true"
            />

            <div className="ml-20">
              <details
                className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                  phase.completed
                    ? "border-green-500/30 bg-gray-900 hover:border-green-400/50"
                    : "border-gray-800 bg-gray-900 hover:border-green-500/50"
                }`}
                open={phase.id === 1}
              >
                <summary className="list-none cursor-pointer p-6 transition-colors hover:bg-green-900/20">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <ChevronRight
                        className="roadmap-chevron h-5 w-5 text-green-400"
                        aria-hidden="true"
                      />
                      <span className="text-xl font-bold text-green-400">
                        {phase.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        <span className="text-sm font-medium">{phase.duration}</span>
                      </div>
                      {phase.completed ? (
                        <CheckCircle className="h-6 w-6 text-green-400" aria-hidden="true" />
                      ) : (
                        <Circle className="h-6 w-6 text-gray-500" aria-hidden="true" />
                      )}
                    </div>
                  </div>
                </summary>

                <div className="space-y-6 border-t border-gray-800/50 bg-black/20 p-6">
                  <div>
                    <div className="mb-4 flex items-center gap-2">
                      <Target className="h-5 w-5 text-green-400" aria-hidden="true" />
                      <h3 className="font-semibold text-green-400">Learning Goals</h3>
                    </div>
                    <div className="grid gap-3">
                      {phase.goals.map((goal) => (
                        <div
                          key={goal}
                          className="flex items-start gap-3 rounded-lg bg-gray-800/30 p-3"
                        >
                          <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-green-400" aria-hidden="true" />
                          <p className="leading-relaxed text-gray-300">{goal}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {phase.tools && (
                    <div>
                      <div className="mb-4 flex items-center gap-2">
                        <Wrench className="h-5 w-5 text-blue-400" aria-hidden="true" />
                        <h3 className="font-semibold text-blue-400">
                          Tools &amp; Technologies
                        </h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {phase.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-blue-700/30 bg-blue-900/20 px-4 py-2 text-sm text-blue-300"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {phase.handsOn && (
                    <div>
                      <div className="mb-4 flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-purple-400" aria-hidden="true" />
                        <h3 className="font-semibold text-purple-400">
                          Hands-on Projects
                        </h3>
                      </div>
                      <div className="space-y-3">
                        {phase.handsOn.map((project) => (
                          <div
                            key={project}
                            className="flex items-start gap-3 rounded-lg border border-purple-800/20 bg-purple-900/10 p-3"
                          >
                            <div className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-purple-400" aria-hidden="true" />
                            <p className="leading-relaxed text-gray-300">{project}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </details>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <div className="rounded-xl border border-gray-800 bg-gradient-to-r from-gray-900 via-black to-gray-900 p-8 backdrop-blur-sm">
          <div className="mb-4">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-pink-600">
              <Lightbulb className="h-8 w-8 text-white" aria-hidden="true" />
            </div>
          </div>
          <p className="mb-4 max-w-xl text-lg italic text-gray-300">
            &ldquo;Roadmap section is subject to changes as i float around
            currently working on Typescript and MERN stack as it seems to be
            what the market demands.&rdquo; — Ashish Limbu
          </p>
          <p className="font-semibold text-pink-400">
            <FortuneCookie />
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default RoadmapSection;
