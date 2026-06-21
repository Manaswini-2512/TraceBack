import heroBg from "../assets/hero.png";
import {
  ArrowRight,
  Brain,
  GitBranch,
  Target,
  History,
  Code2,
  AlertTriangle,
  Search,
  BookOpen,
} from "lucide-react";

export default function Landing() {
  return (
     <div className="min-h-screen text-white relative overflow-hidden">
      {/* Background Image */}
<div
  className="absolute inset-0 bg-cover bg-center opacity-70"
  style={{
    backgroundImage: `url(${heroBg})`
  }}
></div>
<div className="absolute top-40 left-20 w-3 h-3 bg-violet-400 rounded-full animate-ping"></div>

<div className="absolute top-60 right-40 w-3 h-3 bg-violet-400 rounded-full animate-ping"></div>

<div className="absolute bottom-40 left-1/3 w-3 h-3 bg-violet-400 rounded-full animate-ping"></div>

{/* Dark Overlay */}
<div className="absolute inset-0 bg-black/50"></div>
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-40 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl" />
      </div>
       <div className="relative z-10">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-zinc-800">
        <h1 className="text-2xl font-bold text-white hover:text-violet-400 transition">
  TraceBack
</h1>

        <a
          href="/analyze"
          className="px-4 py-2 rounded-xl border border-zinc-700 hover:border-violet-500 transition"
        >
          Get Started
        </a>
      </nav>
   
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-8 py-20 text-center">

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 text-zinc-400 text-sm mb-8">
          AI-Powered Coding Growth Mentor
        </div>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 hover:scale-105 transition duration-500">
          Trace Every Mistake
          <br />
          <span className="text-violet-500">
            To Its Root Cause
          </span>
        </h1>

        <p className="max-w-3xl mx-auto text-zinc-400 text-xl mb-10 leading-relaxed">
          Transform coding mistakes into personalized learning insights.
          Identify recurring mistakes, uncover concept gaps, discover
          prerequisite topics, and receive targeted practice recommendations.
        </p>

        <div className="flex justify-center gap-4">

          <a
            href="/analyze"
            className="bg-violet-600 hover:bg-violet-500 px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-violet-500/30 hover:shadow-violet-500/60 transition-all"
          >
            Start Analysis
            <ArrowRight size={18} />
          </a>

          <a
            href="#how-it-works"
            className="bg-violet-600 hover:bg-violet-500 transition px-6 py-3 rounded-xl flex items-center gap-2"
          >
            Learn More
          </a>
          <div className="flex justify-center gap-4">
  <a
    href="/visuals"
    className="bg-violet-600 hover:bg-violet-500 px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg shadow-violet-500/30 hover:shadow-violet-500/60 transition-all"
          >
    Explore Visualizer
     <ArrowRight size={18} />
  </a>

</div>
        </div>

      </section>

      {/* Why TraceBack */}
      <section className="max-w-7xl mx-auto px-8 pb-16">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">
            Why TraceBack?
          </h2>

          <p className="text-zinc-400">
            More than an AI code reviewer — a personalized coding mentor.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-violet-500 hover:-translate-y-1 transition-all duration-300">
            <History className="text-violet-500 mb-4" size={30} />
            <h3 className="text-xl font-semibold mb-2">
              Mistake Memory
            </h3>
            <p className="text-zinc-400">
              Remembers recurring mistakes and identifies long-term learning patterns.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-violet-500 hover:-translate-y-1 transition-all duration-300">
            <Brain className="text-violet-500 mb-4" size={30} />
            <h3 className="text-xl font-semibold mb-2">
              Concept Gaps
            </h3>
            <p className="text-zinc-400">
              Detects the underlying concepts responsible for repeated mistakes.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-violet-500 hover:-translate-y-1 transition-all duration-300">
            <GitBranch className="text-violet-500 mb-4" size={30} />
            <h3 className="text-xl font-semibold mb-2">
              Learning Dependency Graphs
            </h3>
            <p className="text-zinc-400">
              Maps advanced topics to prerequisite concepts for structured learning.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-violet-500 hover:-translate-y-1 transition-all duration-300">
            <Target className="text-violet-500 mb-4" size={30} />
            <h3 className="text-xl font-semibold mb-2">
              Targeted Practice
            </h3>
            <p className="text-zinc-400">
              Recommends specific questions based on weaknesses and learning history.
            </p>
          </div>

        </div>

      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-8 py-24">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">
            How TraceBack Works
          </h2>

          <p className="text-zinc-400">
            Transform coding mistakes into actionable learning insights.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 w-36 text-center">
            <Code2 className="mx-auto text-violet-500 mb-3" size={28} />
            <h3 className="font-semibold">Code</h3>
          </div>

          <ArrowRight className="text-violet-500 hidden md:block" />

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 w-36 text-center">
            <AlertTriangle className="mx-auto text-violet-500 mb-3" size={28} />
            <h3 className="font-semibold">Mistakes</h3>
          </div>

          <ArrowRight className="text-violet-500 hidden md:block" />

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 w-36 text-center">
            <Search className="mx-auto text-violet-500 mb-3" size={28} />
            <h3 className="font-semibold">Root Cause</h3>
          </div>

          <ArrowRight className="text-violet-500 hidden md:block" />

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 w-36 text-center">
            <GitBranch className="mx-auto text-violet-500 mb-3" size={28} />
            <h3 className="font-semibold">Dependency Graph</h3>
          </div>

          <ArrowRight className="text-violet-500 hidden md:block" />

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 w-36 text-center">
            <BookOpen className="mx-auto text-violet-500 mb-3" size={28} />
            <h3 className="font-semibold">Prerequisites</h3>
          </div>

          <ArrowRight className="text-violet-500 hidden md:block" />

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 w-36 text-center">
            <Target className="mx-auto text-violet-500 mb-3" size={28} />
            <h3 className="font-semibold">Questions</h3>
          </div>

        </div>

      </section>

      {/* Sample Analysis */}
      <section className="max-w-5xl mx-auto px-8 pb-24">

        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-4">
            Sample Analysis
          </h2>

          <p className="text-zinc-400">
            See how TraceBack identifies the real reason behind mistakes.
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <p className="text-zinc-400 mb-4">Problem</p>

          <h3 className="text-3xl font-semibold mb-8">
            Binary Tree Level Order Traversal
          </h3>

          <div className="grid md:grid-cols-4 gap-8">

            <div>
              <h4 className="text-violet-500 font-semibold mb-3">
                Root Cause
              </h4>
              <p className="text-zinc-300">
                Weak understanding of recursive base conditions.
              </p>
            </div>

            <div>
              <h4 className="text-violet-500 font-semibold mb-3">
                Missed Edge Case
              </h4>
              <p className="text-zinc-300">
                root == NULL
              </p>
            </div>

            <div>
              <h4 className="text-violet-500 font-semibold mb-3">
                Prerequisites
              </h4>
              <ul className="text-zinc-300 list-disc list-inside">
                <li>Recursion</li>
                <li>Tree Traversals</li>
              </ul>
            </div>

            <div>
              <h4 className="text-violet-500 font-semibold mb-3">
                Recommended Questions
              </h4>
              <ul className="text-zinc-300 list-disc list-inside">
                <li>Maximum Depth of Binary Tree</li>
                <li>Same Tree</li>
              </ul>
            </div>

          </div>

        </div>

      </section>
</div>
    </div>
  );
}