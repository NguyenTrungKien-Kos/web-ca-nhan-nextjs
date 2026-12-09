import type { BlogPost, Project, Song } from "@/types/portfolio";

export const projects: Project[] = [
  {
    id: "redorbit-space-habitat",
    slug: "redorbit-space-habitat",
    title: "RedOrbit - A Space Habitat Design Game",
    description:
      "This is a game my team developed during the NASA Space Apps Challenge Hackathon 2025. In about a day and a half, we built a 2D Unity game focused on designing layouts for space habitats. The game aims to educate children about space and the daily life of an astronaut in a space habitat.",
    image: "/images/RedOrbit.png",
    tags: ["Education"],
    link: "https://play.unity.com/en/games/1b0a5636-3f32-470f-bab0-f407323a7bdc/webgl-builds",
    role: "Game Developer (Team Project - NASA Space Apps Challenge 2025)",
    techStack: ["Unity 2D", "C#", "WebGL"],
    highlights: [
      "Built and shipped a playable 2D space habitat builder prototype within a 36-hour hackathon.",
      "Designed interactive modules illustrating how astronauts live and organize daily tasks in orbit.",
      "Exported and published directly to Unity Play WebGL so players can test right in the browser.",
    ],
  },
  {
    id: "atto-the-sheep",
    slug: "atto-the-sheep",
    title: "Atto The Sheep",
    description:
      "This is a game I made with my friends from APCS. It is a 2D top-down RPG developed in Unity about a sheep that has to fight various enemies to protect his fellow sheep.",
    image: "/images/Atto.png",
    tags: ["RPG"],
    link: "https://lehoangan02.itch.io/atto-the-sheep",
    role: "Gameplay & Combat Developer (APCS Team Project)",
    techStack: ["Unity 2D", "C#", "itch.io"],
    highlights: [
      "Implemented 2D top-down movement, enemy waves, and combat mechanics in Unity.",
      "Collaborated with APCS teammates on level progression, sprite animations, and UI feedback.",
      "Packaged and released a playable build on itch.io.",
    ],
  },
  {
    id: "the-path-awakening",
    slug: "the-path-awakening",
    title: "The Path Awakening",
    description:
      "This is a solo-developed 2D action RPG web game where you step into the role of a knight embarking on adventures across the land, wielding magic to protect people from danger.",
    image: "/images/ThePathAwakening.png",
    tags: ["RPG"],
    link: "https://the-path-awakening.vercel.app",
    role: "Solo Developer",
    techStack: ["HTML5 / JavaScript", "Web Game Engine", "Vercel"],
    highlights: [
      "Designed and programmed the entire 2D action RPG solo from combat loops to level flow.",
      "Combined melee knight combat with magic abilities and enemy encounters.",
      "Deployed publicly on Vercel for instant browser play without installation.",
    ],
  },
];

export const songs: Song[] = [
  {
    id: "song-fein",
    title: "FEIN",
    artist: "Travis Scott, Playboi Carti",
    cover: "/images/Fein_Banner.jpg",
    audio: "/audio/Fein_Travis_Scott_Playboi_Carti.mp3",
  },
  {
    id: "song-acai",
    title: "Acai",
    artist: "Cortis",
    cover: "/images/Acai_Banner.jpg",
    audio: "/audio/Acai_Cortis.mp3",
  },
  {
    id: "song-motion",
    title: "Motion",
    artist: "Cortis, Juicy J",
    cover: "/images/Motion_Banner.jpg",
    audio: "/audio/Motion_Cortis.mp3",
  },
  {
    id: "song-new-jeans",
    title: "New Jeans",
    artist: "NewJeans",
    cover: "/images/New_Jeans_Banner.jpg",
    audio: "/audio/New_Jeans_NewJeans.mp3",
  },
];

export const blogs: BlogPost[] = [
  {
    id: "blog-pinn-physics-ai",
    slug: "pinn-physics-ai",
    title:
      "When Physics Meets AI: How Physics-Informed Neural Networks are Rewriting the Rules of Simulation",
    description:
      "AI doesn't have to be a black box. By embedding the fundamental laws of physics directly into neural networks, PINNs can simulate complex physical systems faster and more accurately than traditional computational models.",
    image: "/images/Physics-informed_nerural_networks.png",
    publishedAt: "2026-01-15",
    readTime: "5 min read",
    tags: ["AI", "Physics", "Simulation"],
    content: [
      "Traditional scientific simulations rely heavily on numerical solvers such as Finite Element Analysis or Computational Fluid Dynamics. While accurate, solving partial differential equations (PDEs) over fine meshes becomes computationally expensive when exploring large design spaces.",
      "Physics-Informed Neural Networks (PINNs) bridge data-driven learning and classical physics. Instead of training purely on labeled datasets, a PINN incorporates governing differential equations, initial conditions, and boundary constraints directly into its loss function.",
      "Because automatic differentiation lets the network compute exact spatial and temporal derivatives of its predictions, the model is penalized whenever its output violates conservation laws or known physical dynamics—even in regions where sensor measurements are sparse.",
      "As a result, PINNs act as fast surrogate models for fluid flow, heat transfer, and structural mechanics, turning hours of iterative solver runs into near-instant inference while remaining grounded in physical reality.",
    ],
  },
  {
    id: "blog-rag-enterprise-ai",
    slug: "rag-enterprise-ai",
    title: "Beyond Hallucinations: Why RAG is the Future of Enterprise AI",
    description:
      "Stop letting AI guess the facts. Retrieval-Augmented Generation (RAG) grounds language models in real, external databases, turning creative algorithms into reliable, production-ready experts.",
    image: "/images/RAG.jpg",
    publishedAt: "2026-01-28",
    readTime: "4 min read",
    tags: ["LLM", "RAG", "Backend"],
    content: [
      "Large Language Models excel at reasoning and natural language synthesis, yet relying solely on parameters frozen during pre-training creates two major enterprise risks: outdated knowledge and confident hallucinations.",
      "Retrieval-Augmented Generation (RAG) solves this by separating reasoning from knowledge storage. Before generating an answer, the pipeline embeds the user query, retrieves the most relevant chunks from a vector or hybrid search index, and injects those verified passages into the prompt context.",
      "In production systems, RAG also enables clear source citations and strict access control—documents can be filtered by user permissions before retrieval, and knowledge bases update in seconds without expensive model fine-tuning.",
      "Combining hybrid keyword-plus-semantic retrieval, reranking, and structured evaluation turns general-purpose LLMs into auditable assistants suited for real engineering and business workflows.",
    ],
  },
  {
    id: "blog-next-gen-game-ai",
    slug: "next-gen-game-ai",
    title: "Next-Gen Game AI: Moving Beyond Simple Pathfinding",
    description:
      "Game AI is no longer just about rigid scripts and finite state machines. Today, machine learning powers adaptive NPCs that learn from player tactics and create truly dynamic, emergent gameplay.",
    image: "/images/Game_AI.jpg",
    publishedAt: "2026-02-06",
    readTime: "5 min read",
    tags: ["Game Dev", "AI", "NPC"],
    content: [
      "Classic game AI has long relied on A* pathfinding, finite state machines, and behavior trees. Those tools remain indispensable because designers need predictable, tunable responses that keep gameplay fair and readable.",
      "However, modern games increasingly blend deterministic control layers with learned policies. Reinforcement learning and imitation learning allow bots to discover creative flanking routes, coordinate squad positioning, or adapt to unconventional player strategies.",
      "The key design lesson is balance: players do not want an omniscient opponent with superhuman reaction times—they want believable allies and enemies whose decisions feel reactive and fun to outsmart.",
      "By constraining machine-learned agents with designer-authored reward shaping and utility scoring, studios can unlock emergent encounters while preserving tight control over difficulty pacing.",
    ],
  },
  {
    id: "blog-inference-architecture",
    slug: "inference-architecture",
    title: "Architecting for Inference: Building Backends for AI Workloads",
    description:
      "A brilliant AI model is useless without the infrastructure to serve it. Learn how to design scalable, resilient backend systems and microservices capable of handling real-time machine learning inference.",
    image: "/images/ai-inference-architecture-stack-featured.jpg",
    publishedAt: "2026-02-18",
    readTime: "6 min read",
    tags: ["Architecture", "AI", "Systems"],
    content: [
      "Training a model is often treated as the finish line, yet serving that model under real traffic introduces an entirely different set of engineering constraints: tail latency, GPU memory pressure, cold starts, and burst concurrency.",
      "Effective inference backends decouple lightweight API gateways from compute-heavy model workers. Gateways handle authentication, rate limiting, request validation, and streaming responses, while workers batch requests dynamically to maximize hardware utilization.",
      "Caching frequently repeated embeddings or deterministic outputs at the edge or Redis layer drastically lowers compute cost, and circuit breakers protect downstream services when traffic spikes exceed GPU capacity.",
      "Observability ties the architecture together—tracking token throughput, queue wait time, and P95 latency ensures teams spot bottlenecks before end users notice degraded responsiveness.",
    ],
  },
  {
    id: "blog-quantum-vqe",
    slug: "quantum-vqe",
    title: "The Quantum Edge: A Developer's Guide to VQE",
    description:
      "Quantum computing is finally bridging the gap with practical AI. Discover how the Variational Quantum Eigensolver (VQE) uses hybrid quantum-classical computation to crack complex optimization problems traditional computers cannot touch.",
    image: "/images/vqe.png",
    publishedAt: "2026-03-01",
    readTime: "6 min read",
    tags: ["Quantum", "Optimization", "Algorithms"],
    content: [
      "Near-term Noisy Intermediate-Scale Quantum (NISQ) processors still face strict qubit counts and decoherence limits, making deep fault-tolerant algorithms like Shor's algorithm impractical on today's hardware.",
      "The Variational Quantum Eigensolver (VQE) sidesteps deep circuits through a hybrid loop. A parameterized quantum circuit (ansatz) prepares a trial state and measures an expectation value, while a classical optimizer iteratively tunes the circuit angles to minimize total energy.",
      "Because each quantum circuit stays relatively shallow, VQE tolerates moderate hardware noise far better than purely quantum routines—while still exploring exponentially large state spaces relevant to quantum chemistry and combinatorial optimization.",
      "For software engineers entering quantum development, VQE offers an intuitive mental model: think of the quantum processor as a specialized differentiable layer inside a classical optimization loop.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogs.find((blog) => blog.slug === slug);
}