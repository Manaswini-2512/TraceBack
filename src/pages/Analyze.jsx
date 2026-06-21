import { useState } from "react";
import { Search, Loader2 } from "lucide-react";
import { analyzeCode } from "../services/gemini";

export default function Analyze() {
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [problemName, setProblemName] = useState("");
  const [topic, setTopic] = useState("Arrays");
  const [code, setCode] = useState("");
const [error, setError] = useState("");
const [analysis, setAnalysis] = useState(null);
  const handleAnalyze = async () => {
  try {
    setError("");
    setLoading(true);
    setShowResults(false);

    const response = await analyzeCode(
      problemName,
      topic,
      code
    );
    await new Promise(resolve =>
  setTimeout(resolve, 1500)
);
    const cleaned = response
  .replace(/```json/g, "")
  .replace(/```/g, "");

const parsed = JSON.parse(cleaned);




setAnalysis(parsed);
setShowResults(true);
    
  } 
  catch (err) {
  console.error("FULL ERROR:", err);

  if (err.message.includes("429")) {
    setError(
      "AI usage limit reached. Please try again later."
    );
  } else {
    setError(
      "Unable to analyze the solution right now."
    );
  }
}
  finally {
    setLoading(false);
  }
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
                value={problemName}
                onChange={(e) => setProblemName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-2">
                Topic
              </label>

              <select
  value={topic}
  onChange={(e) => setTopic(e.target.value)}
  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3"
>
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
  value={code}
  onChange={(e) => setCode(e.target.value)}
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

           <h3 className="text-xl font-semibold mb-4">
  Analyzing your solution...
</h3>

<div className="space-y-2 text-zinc-400">

  <p>✓ Evaluating correctness</p>

  <p>✓ Checking time & space complexity</p>

  <p>✓ Detecting edge cases</p>

  <p>✓ Building learning roadmap</p>

  <p>✓ Generating interview feedback</p>

</div>

          </div>
        )}
        {error && (
  <div className="bg-red-500/10 border border-red-500 rounded-2xl p-4 mb-6">
    <p className="text-red-400">
      {error}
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
         {analysis?.optimizationScore}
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
        {analysis?.confidence}%
      </p>
    </div>

    <div>
      <p className="text-zinc-400 text-sm">
        Interview Readiness
      </p>

      <p className="text-4xl font-bold text-yellow-400">
        {analysis?.interviewReadiness}%
      </p>
    </div>

  </div>

  <div className="border-t border-zinc-800 pt-5">

    <p className="text-zinc-300 leading-relaxed">
      {analysis?.summary}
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
      Time: {analysis?.currentComplexity?.time}
    </p>

    <p className="text-red-400 font-semibold">
      Space: {analysis?.currentComplexity?.space}
    </p>
  </div>

  <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800">
    <p className="text-zinc-400 text-sm mb-2">Optimal Complexity</p>

    <p className="text-green-400 font-semibold">
          Time: {analysis?.optimalComplexity?.time}
    </p>

    <p className="text-green-400 font-semibold">
       Space: {analysis?.optimalComplexity?.space}
    </p>
  </div>
 

</div>
  
<div className="mt-8 border-t border-zinc-800 pt-6">

  <h4 className="text-violet-400 font-semibold mb-3">
    Optimization Opportunity
  </h4>

  <p className="text-zinc-300 leading-relaxed max-w-4xl">
    {analysis.optimizationOpportunity}
  </p>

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
       {analysis?.rootCause}
      </p>
    </div>
{analysis?.recurringPattern &&
 analysis.recurringPattern !== "N/A" && (
    <div>
      <h4 className="font-semibold mb-2">
        Recurring Pattern
      </h4>

      <p className="text-zinc-300">
         {analysis?.recurringPattern}
      </p>
    </div>
)}
{analysis?.regressionAlert &&
 analysis.regressionAlert !== "N/A" && (
    <div>
      <h4 className="font-semibold mb-2">
        Regression Alert
      </h4>

      <p className="text-zinc-300">
        {analysis?.regressionAlert}
      </p>
    </div>
)}
  </div>

</div>
{/* Interview Readiness */}

<div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

  <h3 className="text-violet-500 font-semibold mb-3">
    Interview Readiness
  </h3>

  <div className="text-4xl font-bold mb-4">
    {analysis?.interviewReadiness}%
  </div>

  <div className="grid md:grid-cols-2 gap-8">

    <div>
      <h4 className="text-green-400 font-medium mb-2">
        Strengths
      </h4>

      <ul className="list-disc list-inside text-zinc-300">
        {analysis?.strengths?.map((item, index) => (
    <li key={index}>{item}</li>
  ))}
      </ul>
    </div>

    <div>
      <h4 className="text-yellow-400 font-medium mb-2">
        Needs Improvement
      </h4>

      <ul className="list-disc list-inside text-zinc-300">
         {analysis?.improvements?.map((item, index) => (
    <li key={index}>{item}</li>
  ))}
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
               {analysis?.edgeCases?.map((item, index) => (
  <li key={index}>{item}</li>
))}
              </ul>

            </div>

            

            {/* Recommended Questions */}

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

              <h3 className="text-violet-500 font-semibold mb-3">
                Recommended Questions
              </h3>

              <ul className="list-disc list-inside space-y-2">
                {analysis?.recommendedQuestions?.map((item, index) => (
  <li key={index}>{item}</li>
))}
              </ul>

            </div>
              {/* Learning Path */}

<div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

  <h3 className="text-violet-500 font-semibold mb-4">
    Learning Path
  </h3>

  <div className="flex flex-wrap gap-3">

    {analysis?.prerequisites?.map((item, index) => (
      <span
        key={index}
        className="px-4 py-2 bg-violet-500/10 border border-violet-500/30 text-violet-300 rounded-full"
      >
        {item}
      </span>
    ))}

  </div>

</div>
          </div>
        )}

      </div>
    </div>
  );
}