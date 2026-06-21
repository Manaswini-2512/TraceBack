import { useState } from "react";
import { Search, Loader2 } from "lucide-react";

export default function Analyze() {
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAnalyze = () => {
    setLoading(true);
    setShowResults(false);

    setTimeout(() => {
      setLoading(false);
      setShowResults(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      {/* Header */}
      <div className="border-b border-zinc-800 px-8 py-5">
        <h1 className="text-2xl font-bold">
          TraceBack Analysis
        </h1>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-10">

        {/* Hero */}
        <div className="text-center mb-10">

          <h2 className="text-4xl font-bold mb-4">
            Analyze Your Solution
          </h2>

          <p className="text-zinc-400 max-w-2xl mx-auto">
            Discover root causes, concept gaps, missed edge cases,
            prerequisite topics, and personalized question recommendations.
          </p>

        </div>

        {/* Form */}

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 mb-8">

          <div className="grid md:grid-cols-2 gap-6 mb-6">

            <div>
              <label className="block text-zinc-400 mb-2">
                Problem Name
              </label>

              <input
                type="text"
                placeholder="e.g. Binary Tree Level Order Traversal"
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-2">
                Topic
              </label>

              <select className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3">
                <option>Arrays</option>
                <option>Strings</option>
                <option>Trees</option>
                <option>Graphs</option>
                <option>DP</option>
              </select>
            </div>

          </div>

          <div className="mb-6">

            <label className="block text-zinc-400 mb-2">
              Paste Your Code
            </label>

            <textarea
              rows="12"
              placeholder="Paste solution here..."
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 resize-none"
            />

          </div>

          <button
            onClick={handleAnalyze}
            className="bg-violet-600 hover:bg-violet-500 px-6 py-3 rounded-xl flex items-center gap-2"
          >
            <Search size={18} />
            Analyze Solution
          </button>

        </div>

        {/* Loading */}

        {loading && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center">

            <Loader2
              size={40}
              className="animate-spin mx-auto text-violet-500 mb-4"
            />

            <h3 className="text-xl font-semibold mb-2">
              Analyzing your solution...
            </h3>

            <p className="text-zinc-400">
              Detecting mistakes, concept gaps and learning patterns.
            </p>

          </div>
        )}

        {/* Results */}

        {showResults && (
          <div className="space-y-6">
           {/* Analysis Overview */}

<div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

  <div className="flex items-center justify-between mb-4">
<h3 className="text-violet-500 text-lg font-semibold">
  Analysis Overview
</h3>
  
  <span className="bg-green-500/20 text-green-400 px-2.5 py-1 rounded-full text-xs border border-green-500/30">
  Analysis Complete
</span>

</div>

  <div className="grid md:grid-cols-3 gap-6 mb-6">

    <div>
      <p className="text-zinc-400 text-sm">
        Optimization Score
      </p>

      <p className="text-4xl font-bold">
        72
        <span className="text-zinc-500 text-2xl">
          /100
        </span>
      </p>
    </div>

    <div>
      <p className="text-zinc-400 text-sm">
        Confidence
      </p>

      <p className="text-4xl font-bold text-green-400">
        84%
      </p>
    </div>

    <div>
      <p className="text-zinc-400 text-sm">
        Interview Readiness
      </p>

      <p className="text-4xl font-bold text-yellow-400">
        68%
      </p>
    </div>

  </div>

  <div className="border-t border-zinc-800 pt-5">

    <p className="text-zinc-300 leading-relaxed">
      Your solution is logically correct but suffers from
      recursive base-condition mistakes and missing edge case
      coverage. Additional optimization and concept reinforcement
      are recommended before interview-level usage.
    </p>


  </div>
  <div className="border-t border-zinc-800 mt-6 pt-6">

  <h4 className="font-semibold mb-4">
    Complexity Snapshot
  </h4>
<div className="grid md:grid-cols-2 gap-10">

  <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800">
    <p className="text-zinc-400 text-sm mb-2">Current Complexity</p>

    <p className="text-red-400 font-semibold">
      Time: O(N²)
    </p>

    <p className="text-red-400 font-semibold">
      Space: O(N)
    </p>
  </div>

  <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800">
    <p className="text-zinc-400 text-sm mb-2">Optimal Complexity</p>

    <p className="text-green-400 font-semibold">
      Time: O(N)
    </p>

    <p className="text-green-400 font-semibold">
      Space: O(N)
    </p>
  </div>
  <div className="mt-8 p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
  <h4 className="text-violet-400 font-semibold mb-2">
    Optimization Opportunity
  </h4>

  <p className="text-zinc-300">
   Replace repeated subtree traversals with a single BFS
traversal to achieve optimal runtime performance.
  </p>
</div>

</div>
  

</div>

</div>
{/* Root Cause Analysis */}

<div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

  <h3 className="text-violet-500 font-semibold mb-6">
    Root Cause Analysis
  </h3>

  <div className="space-y-5">

    <div>
      <h4 className="font-semibold mb-2">
        Primary Issue
      </h4>

      <p className="text-zinc-300">
        Weak understanding of recursive base conditions.
      </p>
    </div>

    <div>
      <h4 className="font-semibold mb-2">
        Recurring Pattern
      </h4>

      <p className="text-zinc-300">
        Missing null checks and incomplete edge case handling.
      </p>
    </div>

    <div>
      <h4 className="font-semibold mb-2">
        Regression Alert
      </h4>

      <p className="text-zinc-300">
        Similar mistakes were previously fixed in simpler
        problems but have reappeared in tree-based questions.
      </p>
    </div>

  </div>

</div>
{/* Interview Readiness */}

<div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

  <h3 className="text-violet-500 font-semibold mb-3">
    Interview Readiness
  </h3>

  <div className="text-4xl font-bold mb-4">
    68%
  </div>

  <div className="grid md:grid-cols-2 gap-8">

    <div>
      <h4 className="text-green-400 font-medium mb-2">
        Strengths
      </h4>

      <ul className="list-disc list-inside text-zinc-300">
        <li>Logic Correct</li>
        <li>Main Cases Covered</li>
      </ul>
    </div>

    <div>
      <h4 className="text-yellow-400 font-medium mb-2">
        Needs Improvement
      </h4>

      <ul className="list-disc list-inside text-zinc-300">
        <li>Edge Case Coverage</li>
        <li>Complexity Optimization</li>
        <li>Recursive Base Conditions</li>
      </ul>
    </div>

  </div>

</div>

            {/* Edge Cases */}

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

              <h3 className="text-violet-500 font-semibold mb-3">
                Missed Edge Cases
              </h3>

              <ul className="list-disc list-inside space-y-2">
                <li>root == NULL</li>
                <li>single node tree</li>
              </ul>

            </div>

            {/* Prerequisites */}

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

              <h3 className="text-violet-500 font-semibold mb-3">
  Learning Roadmap
</h3>

              <ul className="list-disc list-inside space-y-2">
                <li>Recursion</li>
                <li>Tree Traversals</li>
                <li>DFS Fundamentals</li>
              </ul>

            </div>

            {/* Recommended Questions */}

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

              <h3 className="text-violet-500 font-semibold mb-3">
                Recommended Questions
              </h3>

              <ul className="list-disc list-inside space-y-2">
                <li>Same Tree</li>
                <li>Maximum Depth of Binary Tree</li>
                <li>Balanced Binary Tree</li>
              </ul>

            </div>

            

            {/* Dependency Graph */}

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

              <h3 className="text-violet-500 font-semibold mb-5">
                Learning Dependency Graph
              </h3>
                <div className="flex flex-col items-center gap-3">

  <div className="bg-red-500/20 border border-red-500 text-red-300 px-6 py-3 rounded-xl">
    Missing Base Condition
  </div>

  <span className="text-violet-400 text-xl">↓</span>

  <div className="bg-zinc-950 px-6 py-3 rounded-xl border border-zinc-700">
    Recursion
  </div>

  <span className="text-violet-400 text-xl">↓</span>

  <div className="bg-zinc-950 px-6 py-3 rounded-xl border border-zinc-700">
    Tree Traversals
  </div>

  <span className="text-violet-400 text-xl">↓</span>

  <div className="bg-violet-600 px-6 py-3 rounded-xl">
    Binary Tree Level Order Traversal
  </div>

</div>
              

            </div>

          </div>
        )}

      </div>
    </div>
  );
}